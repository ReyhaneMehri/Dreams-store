import main from "./assets/img/mainbanner.jpeg";
export function Carousel() {
  return(
    <section className="hero">
        <img src={main} alt="banner" />
        <div className="header-info">
          <h2>استایل، فراتـر از
            <br/>
           یک انتـخاب ساده</h2>
          <p>جدیدترین مدل های ، لباس، اکسسوری، تکنولوژی و جواهرات در دنیای دریمز خاص باش</p>
          <button
  className="hero-btn"
  onClick={() => {
    window.scrollTo({
      top:850,
      behavior:"smooth",
    });
  }}
>
  مشاهده محصولات
</button>
        </div>
    </section>
  );
}
