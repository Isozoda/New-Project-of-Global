import React from "react";
import "./App.css";
import img1 from "./assets/image.png";
import img2 from "./assets/Group (12).png";
import img3 from "./assets/Rectangle 1 (1).png";
import img4 from "./assets/Rectangle 3.png";

import img5 from "./assets/Rectangle 4.png";
import img6 from "./assets/Rectangle 5 (1).png";
import img7 from "./assets/Rectangle 6.png";
import img8 from "./assets/Rectangle 7.png";
import imgg from "./assets/Rectangle 10.png";
import imgg2 from "./assets/Rectangle 11.png";
import imgg3 from "./assets/Rectangle 12 (1).png";
import imgg5 from "./assets/Rectangle 13.png";
import imgg4 from "./assets/Rectangle 14.png";
import imgg6 from "./assets/Rectangle 15.png";
import imgg7 from "./assets/Rectangle 16.png";
import Imgggg from "./assets/image 64 (Traced).png";
import Imgggg2 from "./assets/image 65 (Traced).png";
import Imgggg3 from "./assets/image 66 (Traced).png";
import personImage from "./assets/Ellipse 52.png";
import footerImage from "./assets/image copy 2.png";
import icon1 from "./assets/image 4 (Traced).png";
import icon2 from "./assets/image 5 (Traced).png";
import icon3 from "./assets/image 6 (Traced).png";

import Button from "./components/button";
import Mains from "./components/mains";
import Cards from "./components/cards";
import Visacard from "./components/Visacard";
import Buttons2 from "./components/buttons2";
import ThirdCard from "./components/thirdCard";

const App = () => {
  return (
    <div>
      <header className="header">
        <div className="sutun1">
          <img className="logoScreen" src={img1} alt="" />
          <p>
            One platform meeting all <br />
            your relocation needs
          </p>
        </div>
        <div className="meedleBox">
          <p>Home</p>
          <p>Services</p>
          <p>Blog</p>
          <p>Contact </p>
        </div>
        <Button text="Take a scoring test" />
      </header>
      <div className="boxFlex1">
        <div className="boxLeft1">
          <h1>
            One platform <br />
            meeting{" "}
            <span className="spanoreng">
              {" "}
              all your <br />
              relocation
            </span>{" "}
            needs
          </h1>
          <p>
            Get a Global Talent Visa and relocate to the UK. <br />
            Start your journey now
          </p>
          <Button style="#FFBB8A" text="Take a scoring test" />
        </div>
        <img className="imgBig" src={img2} alt="" />
      </div>
      <div className="boxFlexLogo">
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img5} alt="" />
        <img src={img6} alt="" />
        <img src={img7} alt="" />
        <img src={img8} alt="" />
      </div>
      <section className="sections3">
        <h1>Immigration made easy</h1>
        <p>
          Urelocation simplifies the visa process for you and your international
          employees. <br />
          We’ll handle the fine details so you can focus on other tasks
        </p>
      </section>
      <main className="main">
        <Mains
          style="row"
          title="Fast Service"
          p="We research, build, submit, and get approved visas in a fraction of the time while working around your timelines."
          img={imgg}
        />
        <Mains
          style="row-reverse"
          title="Full control and visibility"
          p="Our intuitive platform guides you and your employee through every step of the immigration process, with at-a-glance status updates along the way."
          img={imgg2}
        />
        <Mains
          style="row"
          title="Personalized case managers"
          p="Feel confident with our team of global mobility experts. They’re on hand to answer all your questions, letting you focus on what really matters."
          img={imgg3}
        />
      </main>
      <section className="sections4">
        <h1>
          Who has relocated with the help <br />
          of Immigram?{" "}
        </h1>
        <p>You can be next! Start your relocation journey now</p>
        <div className="gridbox4">
          <Cards img={imgg5} p="Developer" />
          <Cards img={imgg4} p="Data scientists" />
          <Cards img={imgg6} p="UI designer" />
          <Cards img={imgg7} p="Game developer" />
        </div>
      </section>
      <section className="sections6">
        <h1>
          How can I start my <br />
          Global Talent Visa case?
        </h1>
        <p className="p">
          Is here to guide you on every step of preparing a case and becoming a
          Global <br />
          Talent. To start your UK relocation journey choose a preferred route
          on our Platform:
        </p>
        <div className="cardVisa">
          <Visacard
            title="£5,500"
            p1="*In case of the second failed attempt to get the Endorsement, you are
 entitled to a 70% refund of the amount payed. 
"
            p2="*Pay the entire amount and receive an extra 15% discount."
          />
          <Visacard
            title="£4,000"
            p1="*Pay the entire amount and receive an extra 15% discount.
"
            p2="*Non-refundable rate"
          />
        </div>
      </section>
      <section className="sections8">
        <h1>
          What is <br />
          URElocation Platform?
        </h1>
        <h2>Full transparency</h2>
        <p>Live dashboard overviewing the full process</p>
        <div className="buttonFlex">
          <Buttons2 text="clear statuses" />
          <Buttons2 text="timeline" />
          <Buttons2 text="steps" />
          <Buttons2 text="progress" />
        </div>
        <div className="sectionsDiv">
          <h2>Good morning, Yevhen!</h2>
          <p style={{ marginBottom: "35px" }} className="p">
            We collected all steps below, see progress and fill out forms
          </p>
          <div className="threeCardFlex">
            <ThirdCard style="#E5EDFA" img={Imgggg} name="External profile" />
            <ThirdCard
              style="#FFEDDF"
              img={Imgggg2}
              name="Professional journey"
            />
            <ThirdCard style="#EDFFF5" img={Imgggg3} name="Referees" />
          </div>
        </div>
      </section>
      <section className="sections10">
        <h1 className="h1">Not sure if you're eligible?</h1>
        <p>Calculate your chances and get detailed feedback from our team</p>
        <Button text="Take a scoring test" style="#FFBB8A" />
      </section>
      <section className="sections11">
        <h1 className="h1">Testimonials</h1>
        <div className="testimities">
          <div className="lefftBox">
            <img src={personImage} alt="" />
            <h4>Adriano K.</h4>
            <button style={{ marginBottom: "20px" }}>Co-Founder</button>
            <button>Game developer</button>
          </div>
          <div className="textsBoxRight">
            <h3 style={{ marginBottom: "60px" }}>
              I was referred to Immigram by my Ukrainian colleague. What has{" "}
              <br />
              surprised me the most? I was amazed how the Immigram Team <br />
              understood the twists and turns of AI and algorithms I worked on
              at <br />
              companies like Goldman Sachs and Nomura
            </h3>
            <h3 style={{ color: "#5B6574" }}>
              I have a broad experience in academic research with more than 30
              published journal <br />
              papers and book chapters related to Data Science, Machine
              Learning, Statistical <br />
              Methods, Optimization, and Finance.I was surprised that Immigram
              Team were able to <br />
              compile my research papers in a way that you could tell they
              comprehended my <br />
              scientific activity and not just bibliographe it.At the end of the
              day, I came to Immigram <br />
              for a visa and got the visa
            </h3>
          </div>
        </div>
      </section>
      <section className="section13">
        <h1 className="h1">FAQ</h1>
        <select className="select1">
          {" "}
          <br /> <br />
          <br />
          <option value="">What does a Global Talent Visa offer?</option>
          <option value="">What does a Global Talent Visa offer?</option>
          <option value="">What does a Global Talent Visa offer?</option>
        </select>
        <div className="">
          <select className="select2">
            <option value="">Who can apply for the Global Talent Visa?</option>
            <option value="">Who can apply for the Global Talent Visa?</option>
            <option value="">Who can apply for the Global Talent Visa?</option>
          </select>
        </div>
        <div className="lastBOx">
          <h3
            style={{ color: "#5EB083", fontSize: "22px", marginBottom: "15px" }}
          >
            What does a Global Talent Visa offer?
          </h3>
          <p
            style={{ color: "#325B65", fontSize: "18px", fontWeight: "bolder" }}
          >
            Global Talent candidates in digital tech will need to attach a
            completed Visa application form, which includes: <br />
            • A Personal Statement; <br />
            • A CV, containing your experience, contributions to the relevant
            field, publications, etc; <br />
            • At least 3 letters of recommendation from recognised leaders in
            the tech industry; <br />• Up to 10 pieces of evidence in relation
            to the relevant Eligibility Criteria.
          </p>
        </div>
        <select className="select3">
          <option value="">What does Immigram offer?</option>
          <option value="">What does Immigram offer?</option>
          <option value="">What does Immigram offer?</option>
        </select>
      </section>
      <footer className="footer">
        <div className="footerDiv">
          <div className="sutuni1ofFooter">
            <img src={footerImage} alt="" />
            <p>
              All immigration advice is <br />
              provided by OISC regulated <br />
              partner. Ref No. F202100337
            </p>
          </div>
          <div className="sutuni2ofFooter">
            <h3>Main menu</h3>
            <span>Home</span>
            <span>Services</span>
            <span>Blog</span>
            <span>Contact </span>
          </div>
          <div className="sutuni3ofFooter">
            <h3>Address</h3>
            <p>
              132-134 Lots Rd, Chelsea, <br />
              London SW10 0RJ
            </p>
          </div>
          <div className="sutuni4OfFooter">
            <h3>Follow us</h3>
            <div className="iconBoxFlex">
              <img src={icon1} alt="" />
              <img src={icon2} alt="" />
              <img src={icon3} alt="" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
