/**
 * Home.jsx
 * -----------------------------------------
 * الاستخدام: الصفحة الرئيسية. شغلها بس ترتيب الأقسام مع بعض - كل قسم
 * (CategoryList, LatestProductsSection...) هو component مستقل جوه components/ui/.
 * لو حبيت تعيد ترتيب الصفحة أو تحذف قسم، بتعدل هنا بس بسهولة.
 */
import Navbar from "../../components/layout/Navbar";
// الأقسام دي أمثلة - لازم تتعمل كـ components منفصلة جوه components/ui/
// import CategoryList from "../../components/ui/CategoryList";
// import LatestProductsSection from "../../components/ui/LatestProductsSection";
// import BestSellersSection from "../../components/ui/BestSellersSection";
// import DownloadAppSection from "../../components/ui/DownloadAppSection";
// import FaqSection from "../../components/ui/FaqSection";
// import Footer from "../../components/layout/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      {/* <CategoryList />               نقطة 3، 5 في الـ PDF */}
      {/* <LatestProductsSection />      نقطة 4 */}
      {/* <BestSellersSection />         نقطة 6 */}
      {/* <DownloadAppSection />         نقطة 7 */}
      {/* <FaqSection />                 نقطة 8 */}
      {/* <Footer />                     نقطة 9 */}
    </div>
  );
}

export default Home;
