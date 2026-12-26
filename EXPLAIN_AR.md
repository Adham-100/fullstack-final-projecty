# شرح المشروع

## الفكرة في سطرين

الفرونت إند (React) بيبعت طلبات بـ axios للباك إند (Express)، والباك إند بيقرا ويكتب في MongoDB ويرجّع JSON.

## رحلة طلب واحد: لما تدوس Like

1. `PostCard.js`: الدالة `handleLike` بتغيّر الشكل فوراً (Optimistic UI)، وبعدها تبعت `PUT /api/posts/:id/like`.
2. `index.js` في الباك إند بيوجّه الطلب لـ `postRoutes.js`.
3. `authenticateToken.js` بيتأكد من التوكن ويحط بيانات المستخدم في `req.user`.
4. `postController.js`: الدالة `likePost` بتضيف الـ id بـ `$addToSet` أو تشيله بـ `$pull`.
5. لو الطلب فشل، الفرونت إند بيرجّع اللايك زي ما كان.

لو فهمت الرحلة دي، باقي المشروع ماشي بنفس الطريقة.

## كل جزء جاي من أنهي PDF

| الجزء | الملفات | الـ PDF |
| --- | --- | --- |
| السيرفر والـ routes والـ controllers والـ middleware | `index.js`, `routes`, `controllers`, `middleware` | Express-Session |
| Models و Schemas | `models` | Express-Packages, Mongoose-ODM-with-NEST |
| الاستعلامات: find, $in, $or, $pull, skip, limit | `controllers` | Mongo-DB |
| bcrypt, cors, dotenv, Joi, jsend, rate limit | `index.js`, `utils/schemas.js`, `authController.js` | Express-Packages (1) |
| JWT و Multer و Nodemailer | `authenticateToken.js`, `upload.js`, `sendMail.js` | authentication-and-authorization |
| async / await و try / catch | كل الـ controllers | Session-7-Adv-JavaScript |
| map, filter, find, spread, ternary | في كل مكان | JavaScript-6-ES6 |
| Props و Conditional Rendering و CSS Modules | `components`, `Messages.module.css` | Session-2-React |
| useState, useEffect, الفورم, axios | `pages`, `components` | Session-3-React-Hooks |
| Routes, NavLink, useParams | `App.js`, `Sidebar.js` | Session-4-React-(Routing) |
| createSlice, store, useSelector, useDispatch | `src/redux` | Session-5-React-Redux |
| localStorage, setInterval, window.location | `authSlice.js`, `Navbar.js`, `api.js` | Session-4-BOM |

## حاجات مش مشروحة في الماتريال

المشروع مطلوب فيه حاجات الـ PDFs ما شرحتهاش، فاستخدمت أبسط حل ليها. راجعها كويس:

- **FormData** في `PostForm.js` و `Profile.js`: عشان نبعت صورة لـ Multer.
- **Bootstrap classes** زي `card` و `btn` و `col-md-9`: مطلوبة في ملف المشروع.
- **`mongoose.connect`** في `index.js`: مذكورة بالاسم بس، من غير مثال Express.
- **`axios.post / put / delete` والـ headers**: السلايدات فيها `axios.get` بس، والباقي بنفس الطريقة.
- **`encodeURIComponent`**: عشان كلمة البحث ممكن يكون فيها مسافة أو `#`.
- **`@media`** في `App.css`: مذكورة بالاسم في الكورس من غير شرح.
- **دوال JavaScript صغيرة** زي `slice` و `join` و `toLocaleString`.

وحاجات اتجنبتها عشان مش في الماتريال: `populate` (بدلها `utils/getUsers.js`)، و `$regex` في البحث (بدلها `filter` و `includes`)، و `useNavigate` (بدلها `window.location.href`)، و `createAsyncThunk`.

## أسئلة ممكن تتسأل فيها

- **ليه بنعمل hash للباسورد؟** عشان لو قاعدة البيانات اتسرقت، الباسورد الحقيقي ما يبانش.
- **الفرق بين 401 و 403؟** 401 يعني مش مسجل دخول. 403 يعني مسجل، بس مش مسموح لك (زي مسح بوست حد تاني).
- **ليه Redux و localStorage مع بعض؟** Redux بيضيع مع الـ refresh، و localStorage بيفضل.
- **الإشعارات بتوصل إزاي من غير refresh؟** `setInterval` بيسأل الباك إند كل 5 ثواني. دي محاكاة، مش Socket.IO.
- **ليه `clearInterval` في الآخر؟** عشان الطلبات تقف لما الـ component يتقفل.
