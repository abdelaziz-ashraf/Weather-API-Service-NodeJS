# مراجعة الكود واقتراحات التحسين

مرحباً! بناءً على طلبك، قمت بمراجعة الكود الخاص بك. بدلاً من تعديل ملفاتك مباشرة، سأعرض هنا الكود الحالي بجانب الكود المقترح مع شرح باللغة العربية لمزايا كل تعديل.

---

## 1. ملف الموديل `models/User.js`

هذا الملف مسؤول عن تعريف شكل بيانات المستخدم في قاعدة البيانات.

### الكود الحالي (قبل التعديل)

```javascript
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    }, 
    email: {
        type: String,
        required:true, 
        unique:true,
    }, 
    password: {
        type: String,
        required:true, 
        min: 8,
    }
}, { timestamps: true });


userSchema.methods.createToken = function () {
    return jwt.sign({ id: this._id, email: this.email }, process.env.JWT_SECRET, { expiresIn: '1d' });
}


const User = mongoose.model('User', userSchema);


module.exports = User;
```

### الكود المقترح (بعد التعديل)

```javascript
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required:true,
        unique:true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required:true,
        minlength: 8,
    }
}, { timestamps: true });


userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.methods.createToken = function () {
    return jwt.sign({ id: this._id, email: this.email }, process.env.JWT_SECRET, { expiresIn: '1d' });
}

userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};


const User = mongoose.model('User', userSchema);


module.exports = User;
```

### لماذا هذا التعديل أفضل؟ (الشرح)

1.  **تشفير كلمة المرور في الموديل (Fat Model):** تم نقل منطق تشفير كلمة المرور من الـ `Controller` إلى الـ `Model` باستخدام `pre-save hook`. هذا يضمن أن كلمة المرور سيتم تشفيرها تلقائيًا قبل أي عملية حفظ للمستخدم. هذا المبدأ يجعل الكود **أكثر أمانًا وقابلية للصيانة**، حيث أن منطق التشفير موجود في مكان واحد فقط.
2.  **التحقق من صحة البيانات (Improved Validation):** أضفنا قواعد تحقق أقوى:
    *   `required: true` و `trim: true` لحقل الاسم لضمان وجوده وإزالة المسافات الزائدة.
    *   `trim: true` و `lowercase: true` لحقل البريد الإلكتروني لمنع المشاكل الناتجة عن المسافات الزائدة أو اختلاف حالة الأحرف.
    *   تم تصحيح `min: 8` إلى `minlength: 8` لكلمة المرور، وهو الخيار الصحيح في Mongoose للتحقق من طول النص.
3.  **دالة مقارنة كلمة المرور (`comparePassword`):** إضافة دالة مخصصة لمقارنة كلمة المرور داخل الموديل نفسه يجعل الكود أنظف ويحسن من مبدأ تغليف المنطق (Encapsulation).

---

## 2. ملف التحكم `controllers/AuthController.js`

هذا الملف مسؤول عن منطق تسجيل الدخول وإنشاء حساب جديد.

### الكود الحالي (قبل التعديل)

```javascript
const User = require('../models/User');
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');

module.exports.register = asyncHandler(async (req, res) => {
    const isExistingUser = await User.findOne({ email: req.body.email });
    if(isExistingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    let user = new User({
        name: req.body.name,
        email: req.body.email,
        password: await bcrypt.hash(req.body.password, 10),
    })
    await user.save();

    return res.status(201).json({ message: 'User registered successfully, you can now login' });
});

module.exports.login = asyncHandler( async (req, res) => {
    const user = await User.findOne({ email: req.body.email });
    if(!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isPasswordMatch = await bcrypt.compare(req.body.password, user.password);
    if(!isPasswordMatch) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = user.createToken();
    return res.status(200).json({ message: 'Login successful', user: { name: user.name, token } });
});
```

### الكود المقترح (بعد التعديل)

```javascript
const User = require('../models/User');
const asyncHandler = require('express-async-handler');

module.exports.register = asyncHandler(async (req, res) => {
    const { email, name, password } = req.body;
    const existingUser = await User.findOne({ email });
    if(existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    await User.create({
        name,
        email,
        password,
    });

    return res.status(201).json({ message: 'User registered successfully, you can now login' });
});

module.exports.login = asyncHandler( async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if(!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isPasswordMatch = await user.comparePassword(password);
    if(!isPasswordMatch) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = user.createToken();
    return res.status(200).json({ message: 'Login successful', user: { name: user.name, token } });
});
```

### لماذا هذا التعديل أفضل؟ (الشرح)

1.  **وحدة تحكم بسيطة (Skinny Controller):** الـ `Controller` أصبح الآن **أبسط وأكثر تركيزًا** على مهمته الأساسية: التعامل مع طلبات الـ HTTP والردود. تم تفويض منطق العمل (business logic) مثل تشفير ومقارنة كلمة المرور إلى الـ `Model`.
2.  **كود أوضح ومختصر:**
    *   استخدام `User.create()` يجعل عملية إنشاء المستخدم أكثر اختصارًا ووضوحًا من إنشاء كائن جديد ثم حفظه.
    *   استخدام `destructuring` للمتغيرات من `req.body` (`const { email, name, password } = req.body;`) يجعل الكود أسهل في القراءة.
3.  **استخدام دوال الموديل:** الآن دالة `login` تستخدم `user.comparePassword()` التي أنشأناها في الموديل، مما يجعل الـ `Controller` لا يحتاج لمعرفة التفاصيل الداخلية لكيفية مقارنة كلمات المرور.
