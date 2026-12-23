import { useEffect } from "react";
import { useLocation, useNavigate, useOutletContext } from "react-router-dom";
import {
  FilePlus,
  RefreshCw,
  Copy,
  Users,
  Tag,
  Monitor,
  Shield,
  Activity,
  Bell,
  ArrowRight,
} from "lucide-react";
import { imageUrls } from "../../config/imageUrls";
import Container from "./components/Container";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FooterBanner from "./components/footerBanner";
import CTA from "../../components/CTA";
import { LICENSE_SERVICES } from "../../utils/licensing";

const SERVICE_ICONS = {
  "new-registration": FilePlus,
  renewal: RefreshCw,
  replacement: Copy,
  "ownership-change": Users,
  "custom-plate": Tag,
};

const STEPS = [
  {
    id: "01",
    title: "Choose a Service",
    body: "Select the licensing service that matches your need from our options.",
  },
  {
    id: "02",
    title: "Submit Your Details",
    body: "Fill in your vehicle and personal information, then upload required documents.",
  },
  {
    id: "03",
    title: "Make Secure Payment",
    body: "Pay the applicable fees securely through our encrypted payment gateway.",
  },
  {
    id: "04",
    title: "Track Your Application",
    body: "Monitor your application status in real-time and get notified when it's ready.",
  },
];

const BENEFITS = [
  {
    title: "Easy Online Registration",
    body: "Complete your entire registration process online without visiting any office.",
    icon: Monitor,
    color: "#000066",
  },
  {
    title: "Secure Payments",
    body: "All transactions are encrypted and protected by industry-standard security protocols.",
    icon: Shield,
    color: "#1FA750",
  },
  {
    title: "Application Tracking",
    body: "Track the status of your application in real time from your personal dashboard.",
    icon: Activity,
    color: "#3B82F6",
  },
  {
    title: "Renewal Reminders",
    body: "Get timely notifications before your vehicle documents expire so you're never caught off guard.",
    icon: Bell,
    color: "#E6B800",
  },
];

function Licensing() {
  const location = useLocation();
  const navigate = useNavigate();
  const { onContactClick } = useOutletContext();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) setTimeout(() => element.scrollIntoView({ behavior: "smooth" }), 0);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const startApply = (serviceId) => {
    navigate(serviceId ? `/licensing/apply?service=${serviceId}` : "/licensing/apply");
  };

  return (
    <section>
      {/* HERO */}
      <div className="relative min-h-[640px] h-[75vh] max-md:h-auto max-md:min-h-[520px] flex items-center justify-center">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `linear-gradient(rgba(4, 4, 13, 0.78), rgba(4, 4, 13, 0.78)), url(${imageUrls.servicesHeroBg})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        />
        <Container className="text-white text-center relative w-full">
          <div className="flex flex-col gap-4 items-center max-w-4xl mx-auto">
            <p className="text-(--red) text-sm font-[title] font-bold tracking-wide uppercase">
              VEHICLE LICENSING
            </p>
            <h1 className="font-[title] text-[56px] max-lg:text-[40px] font-bold max-md:text-[36px] leading-tight tracking-tight">
              Vehicle License Registration & Renewal
            </h1>
            <p className="text-white/90 text-lg max-lg:text-base max-md:text-sm max-w-3xl leading-relaxed">
              Simplify your vehicle registration and renewal process. Submit your
              information, upload required documents, make a secure payment, and
              track your application from one convenient platform.
            </p>
            <div className="flex gap-4 max-md:flex-col max-md:w-full justify-center mt-2">
              <CTA color="red" name="Register / Renew Vehicle" onClick={() => startApply()} />
              <button
                type="button"
                onClick={() => navigate("/licensing/track")}
                className="text-sm lg:text-[16px] cursor-pointer px-4 py-2 lg:px-6 lg:py-3 font-[body] rounded-md bg-transparent text-white border border-white hover:bg-white/10 transition-all duration-200"
              >
                Track Application
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* OUR SERVICES — 3 on top, 2 centered below */}
      <Container>
        <Header
          sub1="OUR SERVICES"
          title="What would you like to do?"
          sub2="Choose from our range of vehicle licensing services. We make the process fast, transparent, and stress-free from start to finish."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-6">
          {LICENSE_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id];
            return (
              <div
                key={service.id}
                className={`flex flex-col gap-4 border border-[#E5E7EB] rounded-2xl p-8 bg-white xl:col-span-2 ${
                  index === 3 ? "xl:col-start-2" : ""
                }`}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: service.iconBg }}
                >
                  <Icon size={24} strokeWidth={1.75} style={{ color: service.iconColor }} />
                </div>
                <p className="font-[title] font-black text-xl text-gray-900">{service.name}</p>
                <p className="text-(--grey) text-[16px] leading-relaxed flex-1">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => startApply(service.id)}
                  className="w-fit border border-(--blue) text-(--blue) rounded-md px-5 py-2.5 text-sm font-medium hover:bg-[#E6E6F0] transition cursor-pointer mt-1"
                >
                  {service.cta}
                </button>
              </div>
            );
          })}
        </div>
      </Container>

      {/* HOW IT WORKS */}
      <Container>
        <Header
          sub1="HOW IT WORKS"
          title="Four Simple Steps"
          sub2="From choosing your service to receiving your documents, we've made the process as smooth as possible."
        />
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 lg:gap-0">
          {STEPS.map((step, index) => (
            <div key={step.id} className="flex lg:flex-1 items-start">
              <div className="flex flex-col items-center text-center gap-3 flex-1 px-2">
                <div
                  className={`w-[72px] h-[72px] rounded-full flex items-center justify-center shrink-0 ${
                    index === 3 ? "bg-(--red)" : "bg-(--blue)"
                  }`}
                >
                  <span className="text-white font-[title] font-bold text-lg tracking-wide">
                    {step.id}
                  </span>
                </div>
                <p className="font-[title] font-black text-lg text-gray-900">{step.title}</p>
                <p className="text-(--grey) text-[15px] leading-relaxed max-w-[220px]">
                  {step.body}
                </p>
              </div>
              {index < STEPS.length - 1 && (
                <div className="hidden lg:flex items-center justify-center shrink-0 w-10 pt-[28px]">
                  <ArrowRight size={16} strokeWidth={2.5} className="text-(--red)" aria-hidden />
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>

      {/* WHY CHOOSE US */}
      <Container>
        <Header
          sub1="WHY CHOOSE US"
          title="Benefits of Using FoliTracks Licensing"
          sub2="We take the complexity out of vehicle licensing so you can focus on what matters - getting back on the road."
        />
        <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="bg-white rounded-2xl py-8 px-6 outline border-t-6 flex flex-col items-center text-center"
                style={{
                  outlineColor: benefit.color,
                  borderTopColor: benefit.color,
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${benefit.color}1A` }}
                >
                  <Icon size={26} strokeWidth={1.5} style={{ color: benefit.color }} />
                </div>
                <p className="font-[title] font-bold text-lg mb-2 text-gray-900">
                  {benefit.title}
                </p>
                <p className="text-(--grey) text-[15px] leading-relaxed">{benefit.body}</p>
              </div>
            );
          })}
        </div>
      </Container>

      {/* STATS */}
      <Container className="bg-(--black) text-(--white)">
        <div className="flex justify-between max-md:flex-col max-md:gap-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <p className="text-6xl max-lg:text-5xl max-md:text-3xl font-[number]">450+</p>
            <p className="max-md:text-lg">Vehicles Registered</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-6xl max-lg:text-5xl max-md:text-3xl font-[number]">98.9%</p>
            <p className="max-md:text-lg">Customer Satisfaction Rate</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-6xl max-lg:text-5xl max-md:text-3xl font-[number]">5,000+</p>
            <p className="max-md:text-lg">Documents Processed</p>
          </div>
        </div>
      </Container>

      <FooterBanner
        title="Ready to register or renew your vehicle?"
        subTitle="Start your vehicle licensing journey today. It only takes few minutes and you can track your application every step of the way."
        button1="Get Started"
        button1Color="red"
        button1Click={() => startApply()}
        img={imageUrls.ctaImg}
      />
      <Footer onContactClick={onContactClick} />
    </section>
  );
}

export default Licensing;
