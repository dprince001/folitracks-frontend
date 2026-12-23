import imageUrls from "../../../config/imageUrls";
import licenseServiceIcon from "../../../assets/landing/license-service.svg";

export const HOWS = [
  {
    id: 1,
    title: "Register Your Vehicle",
    body: "Create your account and register your car in just a few clicks. Each vehicle gets a unique QR code linked to its service profile.",
    btn: "Register Your Car",
    img: imageUrls.how1,
  },
  {
    id: 2,
    title: "Access via QR Code",
    body: "Scan or upload your car’s QR code anytime to instantly view its service history, repair details, and upcoming maintenance needs.",
    btn: "Scan QR Code",
    img: imageUrls.how2,
  },
  {
    id: 3,
    title: "View and Track Your Service History",
    body: "Each time your car is serviced, the details are automatically added by our team. You can view your complete maintenance history anytime and track upcoming or overdue services.",
    img: imageUrls.how3,
  },
  {
    id: 4,
    title: "Set Maintenance Reminders",
    body: "Never miss a service again. Set automatic reminders for upcoming services and periodic checkups to keep your car running smoothly.",
    img: imageUrls.how4,
  },
];

export const BRANDS = [
  {
    id: 1,
    img: imageUrls.mercedes,
  },
  {
    id: 2,
    img: imageUrls.toyota,
  },
  {
    id: 3,
    img: imageUrls.lexus,
  },
  {
    id: 4,
    img: imageUrls.bmw,
  },
  {
    id: 5,
    img: imageUrls.ford,
  },
  {
    id: 6,
    img: imageUrls.hyundai,
  },
  {
    id: 7,
    img: imageUrls.kia,
  },
];

export const STATS = [
  {
    id: 1,
    num: "450+",
    text: "Vehicles Serviced",
  },
  {
    id: 2,
    num: "98.9%",
    text: "Customer Satisfaction Rate",
  },
  {
    id: 3,
    num: "350+",
    text: "Car Parts Sold",
  },
];

export const SERVICES = [
  {
    id: 1,
    img: imageUrls.repair,
    title: "Car Repair & Maintenance",
    body: "Keep your car running smoothly with expert repairs and regular servicing in Lagos. From oil changes to diagnostics and suspension work, our certified mechanics ensure your vehicle stays reliable on the road.",
    color: "#F59E0B",
  },
  {
    id: 2,
    img: imageUrls.qr,
    title: "Service History Record via QR Code",
    body: "Track every service, repair, and maintenance update in one place. Your car’s complete digital record is accessible anytime, anywhere through your unique QR code—making vehicle management transparent.",
    color: "#1FA750",
  },
  {
    id: 3,
    img: imageUrls.parts,
    title: "Spare Parts Sales & Shipping",
    body: "Get genuine spare parts for any car brand, including rare and hard-to-find components. We source quality parts and deliver across Nigeria to keep your car in top condition without stress.",
    color: "#3B82F6",
  },
  {
    id: 4,
    img: imageUrls.paint,
    title: "Body Work & Paint Jobs",
    body: "Restore your vehicle’s look with premium body repair and professional paint jobs. Whether it’s fixing dents, scratches, or a full respray, we deliver factory-finish results that make your car look brand new.",
    color: "#FF0000",
  },
  {
    id: 5,
    img: licenseServiceIcon,
    title: "Vehicle Licensing",
    body: "Handle all your vehicle licensing needs in one place. From new registrations to renewals and transfers, we simplify the process so you can stay compliant and get back on the road without the hassle.",
    color: "#8B5CF6",
    href: "/licensing",
  },
];

export const ABOUTS = [
  {
    id: 1,
    title: "Expert Car Repair & Maintenance in Lagos",
    subtitle:
      "Get premium car repair and maintenance from trusted in-house mechanics in Lagos. Every service is handled with precision, transparency, and genuine expertise to keep your vehicle performing at its best.",
    img: imageUrls.aboutCard1,
    bg: "#000038",
    text: "#E6E6F0",
  },
  {
    id: 2,
    title: "Digitized Service Records with Smart QR Access",
    subtitle:
      "Your car’s full maintenance history is securely stored and accessible through a unique QR code. View every service record anytime, anywhere—bringing complete transparency to your vehicle’s care.",
    img: imageUrls.aboutCard2,
    bg: "#E6E6F0",
    text: "#000038",
  },
  {
    id: 3,
    title: "Genuine Spare Parts, Delivered Nationwide",
    subtitle:
      "Find and order original car parts with confidence. From common replacements to rare components, Folitracks ensures fast, reliable access to genuine spare parts anywhere in Nigeria.",
    img: imageUrls.aboutCard3,
    bg: "#E6E6F0",
    text: "#000038",
  },
  {
    id: 4,
    title: "Premium Body Work & Paint Jobs",
    subtitle:
      "Restore your car’s look with precision body work and factory-quality paint jobs. Our team handles everything from dents to full resprays with the same care your car deserves.",
    img: imageUrls.aboutCard4,
    bg: "#000038",
    text: "#E6E6F0",
  },
];

export const PROBLEMS = [
  {
    id: 1,
    text: "Tired of unreliable mechanics who fix one thing and cause another problem a week later?",
  },
  {
    id: 2,
    text: "Own more than one vehicle and finding it hard to keep track of their servicing?",
  },
  {
    id: 3,
    text: "Wish you could see your car’s full maintenance history in one place with upcoming and overdue services?",
  },
  {
    id: 4,
    text: "Struggling to find genuine spare parts or trusted workshops that won’t overcharge you?",
  },
  {
    id: 5,
    text: "Frustrated by the lack of transparency when your car goes in for repair or maintenance?",
  },
];

export const OURSERVICES = [
  {
    id: 1,
    title: "Trusted Car Repairs and Routine Servicing in Lagos",
    img: imageUrls.serviceCard1,
    para: "Service your car in Lagos with top-rated mechanics who get it right the first time. From routine checks to full repairs, we ensure your car runs smoothly and reliably.",
    sub: "Common services:",
    list: [
      {
        id: 1,
        name: "Engine Checks & Replacement",
        icon: imageUrls.commonService1,
      },
      {
        id: 2,
        name: "Oil Change & Filter Replacement",
        icon: imageUrls.commonService2,
      },
      {
        id: 3,
        name: "Exhaust System Service",
        icon: imageUrls.commonService3,
      },
      {
        id: 4,
        name: "Brake Inspection & Repair",
        icon: imageUrls.commonService4,
      },
      {
        id: 5,
        name: "Air Conditioning Services",
        icon: imageUrls.commonService5,
      },
      {
        id: 6,
        name: "Battery Check & Replacement",
        icon: imageUrls.commonService6,
      },
      {
        id: 7,
        name: "Shock Absorber & Suspension Repair",
        icon: imageUrls.commonService7,
      },
      {
        id: 8,
        name: "Wheel Alignment & Balancing",
        icon: imageUrls.commonService8,
      },
      {
        id: 9,
        name: "Electrical & Lighting Issues",
        icon: imageUrls.commonService9,
      },
      {
        id: 10,
        name: "Diagnostics Scan..... and more",
        icon: imageUrls.commonService10,
      },
    ],
  },
  {
    id: 2,
    title: "Your Car’s Complete Service Record Always Within Reach",
    img: imageUrls.serviceCard2,
    para: "Register your car on Folitracks to access your full maintenance history anytime. Your vehicle’s unique QR code keeps every detail organized and easy to find.",
    sub: "What You Get:",
    list: [
      {
        id: 1,
        name: "Complete service history with upcoming and overdue alerts",
        icon: imageUrls.checkIcon,
      },
      {
        id: 2,
        name: "Automatic next-service calculator",
        icon: imageUrls.checkIcon,
      },
      {
        id: 3,
        name: "Multiple vehicle management in one dashboard",
        icon: imageUrls.checkIcon,
      },
      {
        id: 4,
        name: "Service reminders and notifications",
        icon: imageUrls.checkIcon,
      },
      {
        id: 5,
        name: "Accessibility across all devices",
        icon: imageUrls.checkIcon,
      },
    ],
  },
  {
    id: 3,
    title: "Get Quality Spare Parts Without the Stress",
    img: imageUrls.serviceCard3,
    para: "We make it easy to find and order genuine spare parts for any car model — even the rare ones. With our trusted network of suppliers, you’ll never worry about fake or low-quality parts again. Order with confidence and enjoy fast delivery anywhere in Nigeria.",
  },
  {
    id: 4,
    title: "Restore Your Car’s Look with Precision and Care",
    img: imageUrls.serviceCard4,
    para: "From panel beating to full-body resprays, our experts handle every detail to perfection. We use premium materials and modern techniques to ensure your car looks brand new again. Drive out with a flawless finish that reflects true craftsmanship.",
  },
];

export const TERMS = [
  {
    id: 1,
    title: "Agreement to Terms ",
    para: "By scanning a FoliTracks QR code, creating an account, or using our services, you agree to these Terms and Conditions.",
  },
  {
    id: 2,
    title: "Service Overview",
    para: "FoliTracks is a digital platform that helps vehicle owners and service centers manage automobile maintenance records using QR technology.",
  },
  {
    id: 3,
    title: "User Obligations ",
    para: "You agree to:",
    list: [
      { id: 1, text: "Provide accurate and complete information." },
      { id: 2, text: "Keep your login credentials secure." },
      { id: 3, text: "Use FoliTracks lawfully and ethically." },
      {
        id: 4,
        text: "Ensure that maintenance entries are truthful and verifiable.",
      },
    ],
  },
  {
    id: 4,
    title: "Intellectual Property",
    para: "All software, designs, and trademarks on FoliTracks are owned by FoliTracks or its licensors. You may not copy, modify, or distribute any content without written permission.",
  },
  {
    id: 5,
    title: "Service Availability",
    para: "FoliTracks strives to maintain consistent service but does not guarantee uninterrupted access. We may suspend access temporarily for updates or system maintenance.",
  },
  {
    id: 6,
    title: "Limitation of Liability",
    para: "FoliTracks is not liable for:",
    list: [
      {
        id: 1,
        text: "Errors in maintenance data submitted by users or service providers.",
      },
      { id: 2, text: "Losses resulting from downtime or technical failures." },
      {
        id: 3,
        text: "Indirect or incidental damages beyond our reasonable control.",
      },
    ],
  },
  {
    id: 7,
    title: "Account Suspension and Termination",
    para: "We may suspend or terminate accounts that violate these terms or engage in misuse of the platform.",
  },
  {
    id: 8,
    title: "Changes to Terms",
    para: "We may revise these Terms from time to time. Continued use of FoliTracks after updates means you accept the new Terms.",
  },
  {
    id: 9,
    title: "Governing Law",
    para: "These Terms are governed by the laws of the Federal Republic of Nigeria. Any dispute shall be resolved in accordance with Nigerian law in the courts of competent jurisdiction..",
  },
  {
    id: 10,
    title: "Contact Information",
    para: "For questions or complaints, contact us at: support@folitracks.com",
  },
];

export const POLICIES = [
  {
    id: 1,
    title: "Introduction",
    para: "FoliTracks respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, store, and share information when you use our QR-enabled automobile maintenance system.",
  },
  {
    id: 2,
    title: "Information We Collect",
    para: "We collect the following types of data:",
    list: [
      {
        id: 1,
        text: "Personal Information: Name, phone number, email, and vehicle registration details.",
      },
      {
        id: 2,
        text: "Vehicle and Maintenance Data: Service dates, mileage, parts replaced, and service center information.",
      },
      {
        id: 3,
        text: "Usage Data: QR scans, login records, and activity logs.",
      },
      {
        id: 4,
        text: "Technical Data: Device type, IP address, and browser information.",
      },
    ],
  },
  {
    id: 3,
    title: "Purpose of Data Collection",
    para: "We process your data to:",
    list: [
      {
        id: 1,
        text: "Register and manage your FoliTracks account.",
      },
      {
        id: 2,
        text: "Record and retrieve maintenance history.",
      },
      {
        id: 3,
        text: "Send maintenance reminders and updates.",
      },
      {
        id: 4,
        text: "Improve service delivery and security.",
      },
      {
        id: 5,
        text: "Comply with legal and regulatory obligations.",
      },
    ],
  },
  {
    id: 4,
    title: "Data Sharing and Disclosure",
    para: "We may share data only with:",
    list: [
      {
        id: 1,
        text: "Authorized Service Providers involved in vehicle maintenance.",
      },
      {
        id: 2,
        text: "Cloud Hosting Partners for secure data storage.",
      },
      {
        id: 3,
        text: "Regulatory Authorities where required by law. FoliTracks does not sell or lease personal data to any third party.",
      },
    ],
  },
  {
    id: 5,
    title: "Data Storage and Security",
    para: "Your information is stored on secure servers located within and outside Nigeria, following NDPR data transfer rules. We use encryption, firewalls, and access controls to protect your data from unauthorized access or loss.",
  },
  {
    id: 6,
    title: "Data Retention",
    para: "We retain data only as long as your account is active or as required by law. For questions or complaints, contact us at: support@folitracks.com",
  },
  {
    id: 7,
    title: "Your Rights Under Nigerian Law",
    para: "You have the right to:",
    list: [
      {
        id: 1,
        text: "Access and obtain a copy of your personal data.",
      },
      {
        id: 2,
        text: "Request correction of inaccurate information.",
      },
      {
        id: 3,
        text: "Request deletion or restriction of processing.",
      },
      {
        id: 4,
        text: "Withdraw consent for optional communications.       To exercise your rights, contact us at: support@folitracks.com",
      },
    ],
  },
  {
    id: 8,
    title: "Cookies and Analytics",
    para: "FoliTracks uses cookies to enhance functionality and analyze usage. You can control cookie preferences through your browser settings.",
  },
  {
    id: 9,
    title: "Policy Updates",
    para: "We may update this Privacy Policy periodically.",
  },
];
