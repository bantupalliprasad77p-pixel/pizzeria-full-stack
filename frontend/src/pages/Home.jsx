const Home = () => {
  return (
    <div className="home-page">

      {/* ================= OUR STORY ================= */}

      <section className="story-section">

        <h1>Our story</h1>

        <p>
          We believe in good. We launched Fresh Pan Pizza best because
          Aussies had a taste for pizza. Fans were given situations
          where they had to come up with wacky and fun excuses.
          The person with the best excuse won the Best Excuse Badge
          and won Pizzeria vouchers. Their enthusiastic response
          proved that Pizzeria's Fresh Pan Pizza is the tastiest Pan Pizza Ever!
        </p>

        <p>
          Ever since we launched the Tastiest Pan Pizza, ever, people
          have not been able to resist the softest, cheesiest,
          crunchiest, butteriest Pizzeria Fresh Pan Pizza.
          They have been loving the stage in the middle of a performance
          and even finding excuses to be discovered in a football match.
        </p>

        <p>
          We launched Fresh Pan Pizza Best Excuse Awards on our
          Facebook fan page. Fans were given situations where they
          had to come up with wacky and fun excuses. The person with
          the best excuse won the Best Excuse Badge and won Pizzeria
          vouchers. Their enthusiastic response proved that Pizzeria's
          Fresh Pan Pizza was The Tastiest Pan Pizza Ever!
        </p>

      </section>


      {/* INGREDIENTS */}
<section className="home-row">

  <div className="home-image">
    <img
      src="/images/ingredients.jpeg"
      alt="Fresh ingredients"
    />
  </div>

  <div className="home-content">
    <h2>Ingredients</h2>

    <p>
      We believe that good products are made from good ingredients.
      We have our special secret recipe to make our dough and pizza
      sauce. Our fresh ingredients are carefully selected and prepared
      every day.
    </p>

    <p>
      Cheese, olives, fresh vegetables and other toppings are selected
      with care. We believe that using fresh ingredients makes the
      kitchen a better place.
    </p>
  </div>

</section>


      {/* ================= OUR CHEFS ================= */}

      <section className="home-row chefs-row">

        <div className="home-content">

          <h2>Our Chefs</h2>

          <p>
            They make sauces sing and salads dance. They create magic
            with skill, knowledge, passion, and stirring spoons among
            other things. They make goodness so good, it doesn't know
            what to do with itself. We do thought we said it to you.
          </p>

        </div>

        <div className="home-image">

          <img
            src="/images/chef.jpeg"
            alt="Our chefs"
          />

        </div>

      </section>


      {/* DELIVERY */}
<section className="delivery">

  <div className="delivery-image">

    <img
      src="/images/delivery.jpeg"
      alt="45 minutes delivery"
    />

  </div>

  <div className="delivery-text">
    <span>45 min delivery</span>
  </div>

</section>

      

    </div>
  );
};

export default Home;