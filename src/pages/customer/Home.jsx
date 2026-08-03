/**
 * Home.jsx
 * -----------------------------------------
 * الاستخدام: الصفحة الرئيسية. فيها هيرو مؤقت،
 * وبعدين هنضيف باقي الأقسام (CategoryList, LatestProducts...) واحد واحد.
 */
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

function Home() {
  return (
    <div>
      <Navbar />

      <section className="hero-placeholder">
        <h1>مستعمل لكن ثقة</h1>
        <p>هنضيف هنا الهيرو الحقيقي بعدين</p>
      </section>

      {/* <CategoryList />               نقطة 3، 5 في الـ PDF */}
      {/* <LatestProductsSection />      نقطة 4 */}
      {/* <BestSellersSection />         نقطة 6 */}
      {/* <DownloadAppSection />         نقطة 7 */}
      {/* <FaqSection />                 نقطة 8 */}

      <Footer />
    </div>
  );
}

export default Home;