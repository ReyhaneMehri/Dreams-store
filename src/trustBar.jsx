import bag from "./assets/img/bag.jpg";
import send from "./assets/img/send.jpeg";
import help from "./assets/img/help.jpeg";
import quality from "./assets/img/quality.jpg";
import ticke from "./assets/img/security.jpeg";

function TrustBar() {
  return (
    <section id="Trust">
      <div className="Trust-img">
        <img src={bag} alt="bag" />
      </div>
      <div className="Trust-bar">
        <div className="Trust-info">
          <h2>چرا ما؟</h2>
          <p>
            {" "}
            لورم ایپسوم لورم ایپسوم لورم ایپسوم لورم ایپسوم لورم ایپسوم لورم
            ایپسوم لورم ایپسوم لورم ایپسوم لورم ایپسوم لورم ایپسوم لورم ایپسوم
          </p>
        </div>
        <div className="item-wrapper">
          <div className="Trust-item">
            <img src={ticke} alt="post" />
            <h4>کیفیت تضمین شده</h4>
            <p>محصولاتی با بهترین کیفیت و اصالت</p>
          </div>
          <div className="Trust-item">
            <img src={send} alt="snappay" />
            <h4>ارسال سریع</h4>
            <p>سفارش شما در کوتاه&zwnj;ترین زمان به دستتان می&zwnj;رسد</p>
          </div>
          <div className="Trust-item">
            <img src={help} alt="post" />
            <h4>پرداخت امن</h4>
            <p>
                        خریدی ساده و مطمئن با درگاه&zwnj;های معتبر
                    </p>
          </div>
          <div className="Trust-item">
            <img src={quality} alt="post" />
            <h4>پشتیبانی ۲۴/۷</h4>
            <p>
                        اگر مشکلی پیش آمد، همیشه کنار شما هستیم
                    </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default TrustBar;
