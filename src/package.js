import React, { useEffect, useState } from "react";
import './package.css'
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Package() {

    const [caravans, setCaravans] = useState([]);
    const navigate = useNavigate();
    const API_BASE_URL = "https://nusuk.somee.com/api/Caravans";

    useEffect(() => {
        axios.get(API_BASE_URL)
            .then(res => setCaravans(res.data))
            .catch(err => {
                if (err.response) {
                    console.error("Status:", err.response.status);
                    console.error("Data:", err.response.data);
                } else if (err.request) {
                    console.error("No response:", err.request);
                } else {
                    console.error("Error:", err.message);
                }
            });
    }, []);

    return (
        <>
            {/* Hero Section */}
            <section className="hero" id="home">
                <div className="container hero-content">
                    <h2>أداء فريضة الحج والعمرة براحة وطمأنينة</h2>
                    <p>نوفر لك برامج حج وعمرة شاملة بأسعار مناسبة، مع مرافقين متخصصين وخدمات متميزة لرحلة روحانية لا تنسى</p>
                    <a href="#packages" className="cta-button">استعرض العروض</a>
                </div>
            </section>

            {/* قسم المناسك */}
            <section className="rituals" id="rituals">
                <div className="container">
                    <div className="section-title">
                        <h2>مناسك الحج والعمرة</h2>
                    </div>
                    <div className="rituals-container">
                        <div className="ritual-card">
                            <div className="ritual-icon">
                                <i className="fas fa-hands-praying"></i>
                            </div>
                            <div className="ritual-content">
                                <h3>مناسك العمرة</h3>
                                <p>الإحرام، الطواف حول الكعبة، السعي بين الصفا والمروة، الحلق أو التقصير. نقدم شرحًا تفصيليًا لكل خطوة مع أدلة مرافقين.</p>
                                <a href="#" className="offer-button">تعرف أكثر</a>
                            </div>
                        </div>

                        <div className="ritual-card">
                            <div className="ritual-icon">
                                <i className="fas fa-person-praying"></i>
                            </div>
                            <div className="ritual-content">
                                <h3>مناسك الحج</h3>
                                <p>الإحرام، الوقوف بعرفة، المبيت بمزدلفة ومنى، رمي الجمرات، الطواف والإفاضة، السعي. برامج متكاملة مع مرشدين على أعلى مستوى.</p>
                                <a href="#" className="offer-button">تعرف أكثر</a>
                            </div>
                        </div>

                        <div className="ritual-card">
                            <div className="ritual-icon">
                                <i className="fas fa-book-quran"></i>
                            </div>
                            <div className="ritual-content">
                                <h3>البرامج التعليمية</h3>
                                <p>ندوات وورش عمل تعليمية قبل السفر لشرح المناسك بالتفصيل، مع توفير أدلة مرئية ومرشدين روحيين خلال الرحلة.</p>
                                <a href="#" className="offer-button">تعرف أكثر</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters */}
            <section className="filters">
                <div className="container filter-container">
                    <div className="filter-group">
                        <label htmlFor="trip-type">نوع الرحلة</label>
                        <select id="trip-type">
                            <option value="all">جميع الرحلات</option>
                            <option value="hajj">برامج الحج</option>
                            <option value="umrah">برامج العمرة</option>
                            <option value="ramadan">عمرة رمضان</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="duration">مدة الرحلة</label>
                        <select id="duration">
                            <option value="all">جميع المدد</option>
                            <option value="7">7 أيام</option>
                            <option value="10">10 أيام</option>
                            <option value="14">14 يوم</option>
                            <option value="20">20 يوم أو أكثر</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="price-range">نطاق السعر</label>
                        <select id="price-range">
                            <option value="all">جميع الأسعار</option>
                            <option value="economy">اقتصادي (حتى 10,000 ر.س)</option>
                            <option value="standard">متوسط (10,000 - 20,000 ر.س)</option>
                            <option value="premium">متميز (فوق 20,000 ر.س)</option>
                        </select>
                    </div>

                    <button className="filter-button">بحث عن عروض</button>
                </div>
            </section>

            {/* Packages Section */}
            <section className="packages" id="packages">
                <div className="container">
                    <div className="section-title">
                        <div>
                            <h2>عروضنا المميزة</h2>
                            {/* {caravans.map(caravan => (
                                <div key={caravan.id}>
                                    <h3>{caravan.name}</h3>
                                    <p>السعر: {caravan.totalPrice} ر.س</p>
                                    <button
                                        onClick={() => navigate("/booking", {
                                            state: { caravanId: caravan.id, price: caravan.totalPrice }
                                        })}
                                    >
                                        احجز الآن
                                    </button>
                                </div>
                            ))} */}
                        </div>
                    </div>

                    <div className="packages-grid">
                        {/* Package 1   */}
                        <div className="package-card">
                            <div className="package-header">
                                <div className="package-type">عمرة</div>
                                <div className="package-name">عمرة رمضان المباركة</div>
                                <div className="package-price">12,500 ر.س</div>
                                <span className="badge">الأكثر طلباً</span>
                            </div>
                            <div className="package-details">
                                <ul className="details-list">
                                    <li><i className="fas fa-calendar-alt"></i> المدة: 10 أيام</li>
                                    <li><i className="fas fa-plane"></i> طيران مباشر - درجة رجال الأعمال</li>
                                    <li><i className="fas fa-hotel"></i> فندق 5 نجوم على بعد 200m من الحرم</li>
                                    <li><i className="fas fa-bus"></i> مواصلات فاخرة مع مرشدين</li>
                                    <li><i className="fas fa-utensils"></i> إفطار وسحور شامل طوال الرحلة</li>
                                </ul>
                                <button
                                 className="package-button"
                                 onClick={() => navigate("/booking",{
                                    state:{
                                        price:12500,
                                        packageType:"عمرةرمضان المباركة",
                                    }
                                 })}
                                >احجز الآن</button>
                            </div>
                        </div>

                        {/* Package 2  */}
                        <div className="package-card">
                            <div className="package-header">
                                <div className="package-type">حج</div>
                                <div className="package-name">برنامج الحج المتميز</div>
                                <div className="package-price">35,000 ر.س</div>
                                <span className="badge">تخفيض 15%</span>
                            </div>
                            <div className="package-details">
                                <ul className="details-list">
                                    <li><i className="fas fa-calendar-alt"></i> المدة: 20 يوم</li>
                                    <li><i className="fas fa-plane"></i> طيران مباشر مع أمتعة 50 كجم</li>
                                    <li><i className="fas fa-hotel"></i> إقامة في فنادق 5 نجوم في مكة والمدينة</li>
                                    <li><i className="fas fa-user-tie"></i> مرافق ديني متخصص طوال الرحلة</li>
                                    <li><i className="fas fa-bus"></i> حافلات مكيفة مع خدمة التوصيل</li>
                                </ul>
                                <button
                                 className="package-button"
                                 onClick={() =>navigate("/booking",{
                                    state:{
                                        price:35000,
                                        packageType:"برنامج الحج المتميز",
                                    },
                                  
                                 })}
                                 >احجز الآن</button>
                            </div>
                        </div>

                        {/* <Package 3  */}
                        <div className="package-card">
                            <div className="package-header">
                                <div className="package-type">عمرة</div>
                                <div className="package-name">عمرة العائلة الذهبية</div>
                                <div className="package-price">18,500 ر.س</div>
                                <span className="badge">عرض عائلي</span>
                            </div>
                            <div className="package-details">
                                <ul className="details-list">
                                    <li><i className="fas fa-calendar-alt"></i> المدة: 14 يوم</li>
                                    <li><i className="fas fa-plane"></i> تذاكر طيران عائلية</li>
                                    <li><i className="fas fa-hotel"></i> غرف متصلة - فندق 4 نجوم</li>
                                    <li><i className="fas fa-child"></i> أنشطة خاصة للأطفال</li>
                                    <li><i className="fas fa-car"></i> سيارة خاصة مع سائق طوال الرحلة</li>
                                </ul>
                                <button
                                 className="package-button"
                                 onClick={() => navigate("/booking",{
                                    state:{
                                        packageType:"عمرة العائلة الذهبية",
                                        price:18500,
                                    }
                                 })}
                                >احجز الآن</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gold Divider */}
            <div className="gold-divider"></div>


            {/* Features Section */}
            <section className="features" id="features">
                <div className="container">
                    <div className="section-title">
                        <h2>الخدمات</h2>
                    </div>

                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-hands-helping"></i>
                            </div>
                            <h3>مرافقون متخصصون</h3>
                            <p>فريق من المرافقين المؤهلين لمساعدتك في أداء المناسك براحة وطمأنينة</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-star"></i>
                            </div>
                            <h3>خدمات متميزة</h3>
                            <p>إقامة فندقية ممتازة ومواصلات مريحة ووجبات صحية مناسبة</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-shield-alt"></i>
                            </div>
                            <h3>رعاية صحية</h3>
                            <p>فرق طبية مرافقة وصيدلية متنوعة للتأكد من سلامتك طوال الرحلة</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-headset"></i>
                            </div>
                            <h3>دعم على مدار الساعة</h3>
                            <p>خدمة عملاء متاحة 24/7 للرد على استفساراتك قبل وأثناء الرحلة</p>
                        </div>
                    </div>
                </div>
            </section>


        </>
    );

}



