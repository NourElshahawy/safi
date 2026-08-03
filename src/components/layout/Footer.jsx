/**
 * Footer.jsx
 * -----------------------------------------
 * الاستخدام: تذييل الصفحة، فيه لينك "انضم كتاجر" اللي بيبدأ فلو تسجيل التاجر.
 */
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <Link to="/merchant/register">انضم كتاجر</Link>
      {/* روابط الصفحات التعريفية وسياسات المنصة تتضاف هنا لاحقاً */}
    </footer>
  );
}

export default Footer;