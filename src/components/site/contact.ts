export const BUSINESS = {
  name: "Expert Cooling Zone",
  phone: "03117799680",
  phoneTel: "+923117799680",
  whatsapp: "923117799680",
  email: "umairahmad731gb@gmail.com",
  address: "Barki Road, Bao Wala, Lahore, Pakistan",
  areas: ["Barki Road", "DHA", "Gulberg", "Johar Town", "Cantt", "Model Town"],
};

export const waLink = (msg = "Hi Expert Cooling Zone, I need a technician.") =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`;