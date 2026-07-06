import { useState } from "react";

import lakshmi from "../assets/lakshmi.jpg";

import {
  Mail,
  Phone,
  User,
  MessageSquare,
  Send,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {

    event.preventDefault();

    setLoading(true);
    setResult("");

    const formData = new FormData(event.target);

    // Replace with your Web3Forms Access Key
   formData.append(
"access_key",
"9b414fc4-971a-4a05-aebe-9a22d3d91f20"
);

    // Optional Hidden Fields
    formData.append(
      "subject",
      "New Portfolio Contact"
    );

    formData.append(
      "from_name",
      "Lakshmi Portfolio"
    );

    try {

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {

        setResult("success");

        event.target.reset();

      } else {

        console.log(data);

        setResult("error");

      }

    } catch (error) {

      console.log(error);

      setResult("error");

    }

    setLoading(false);

  };

  return (

<section id="contact" className="py-28">

<div className="w-[90%] max-w-7xl mx-auto">

{/* Heading */}

<div className="text-center">

<h2 className="text-6xl font-bold text-white">

Let's{" "}

<span className="bg-gradient-to-r from-cyan-400 via-green-400 to-yellow-300 bg-clip-text text-transparent">

Connect

</span>

</h2>

<div className="w-28 h-1 bg-cyan-400 rounded-full mx-auto mt-5"></div>

<p className="mt-8 text-gray-400 text-xl max-w-3xl mx-auto leading-9">

Ready to bring your ideas to life? Let's discuss how we can create amazing digital experiences together.

</p>

</div>

{/* Profile */}

<div className="flex justify-center mt-12">

<div className="w-44 h-44 rounded-full overflow-hidden border-4 border-cyan-400 shadow-[0_0_40px_#00ffff]">

<img
src={lakshmi}
alt="Lakshmi"
className="w-full h-full object-cover object-top"
/>

</div>

</div>

<div className="grid lg:grid-cols-2 gap-10 mt-20">

{/* LEFT SIDE */}

<div className="bg-[#141c2b] border border-white/10 rounded-3xl p-8">

<div className="flex items-center gap-3 mb-8">

<div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center">

<MessageSquare className="text-cyan-400" />

</div>

<h3 className="text-4xl font-bold bg-gradient-to-r from-yellow-300 via-green-400 to-cyan-400 bg-clip-text text-transparent">

Send Message

</h3>

</div>

<form onSubmit={onSubmit}>
{/* Hidden Fields */}

<input
  type="hidden"
  name="subject"
  value="New Portfolio Contact"
/>

<input
  type="hidden"
  name="from_name"
  value="Lakshmi Portfolio"
/>

{/* ================= NAME ================= */}

<div className="mb-6">

  <label className="flex items-center gap-2 text-white mb-3">

    <User size={18} />

    Name

  </label>

  <input
    type="text"
    name="name"
    required
    placeholder="Your Full Name"
    className="w-full bg-[#1d2638] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 transition"
  />

</div>

{/* ================= EMAIL ================= */}

<div className="mb-6">

  <label className="flex items-center gap-2 text-white mb-3">

    <Mail size={18} />

    Email

  </label>

  <input
    type="email"
    name="email"
    required
    placeholder="your@email.com"
    className="w-full bg-[#1d2638] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 transition"
  />

</div>

{/* ================= MESSAGE ================= */}

<div className="mb-6">

  <label className="flex items-center gap-2 text-white mb-3">

    <MessageSquare size={18} />

    Message

  </label>

  <textarea
    rows={6}
    name="message"
    required
    placeholder="Tell me about your project..."
    className="w-full bg-[#1d2638] border border-white/10 rounded-xl px-5 py-4 text-white resize-none outline-none focus:border-cyan-400 transition"
  />

</div>

{/* ================= SUCCESS ================= */}

{result === "success" && (

<div className="mb-5 rounded-xl border border-green-500 bg-green-500/10 p-4">

<p className="text-green-400 font-semibold">

✅ Message sent successfully!

</p>

</div>

)}

{/* ================= ERROR ================= */}

{result === "error" && (

<div className="mb-5 rounded-xl border border-red-500 bg-red-500/10 p-4">

<p className="text-red-400 font-semibold">

❌ Failed to send message. Please try again.

</p>

</div>

)}

{/* ================= BUTTON ================= */}

<button
  type="submit"
  disabled={loading}
  className="mt-4 w-full bg-cyan-400 hover:bg-cyan-300 disabled:bg-cyan-600 disabled:cursor-not-allowed text-black font-bold py-4 rounded-xl flex justify-center items-center gap-3 transition duration-300"
>

  <Send size={20} />

  {loading ? "Sending..." : "Send Message"}

</button>

</form>

</div>
{/* ================= RIGHT SIDE ================= */}

<div>

  <h3 className="text-4xl font-bold mb-8 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
    Connect With Me
  </h3>

  {/* Email */}

  <a
    href="mailto:annalakshmi2541542@gmail.com"
    className="bg-[#141c2b] border border-white/10 rounded-2xl p-6 flex items-center gap-5 mb-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
  >

    <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center">
      <Mail className="text-cyan-400" />
    </div>

    <div>

      <h4 className="text-white font-bold text-xl">
        Email
      </h4>

      <p className="text-gray-400 break-all">
        annalakshmi2541542@gmail.com
      </p>

    </div>

  </a>

  {/* Phone */}

  <a
    href="tel:+917780556964"
    className="bg-[#141c2b] border border-white/10 rounded-2xl p-6 flex items-center gap-5 mb-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
  >

    <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center">
      <Phone className="text-cyan-400" />
    </div>

    <div>

      <h4 className="text-white font-bold text-xl">
        Phone
      </h4>

      <p className="text-gray-400">
        +91 7780556964
      </p>

    </div>

  </a>

  {/* LinkedIn */}

  <a
    href="https://www.linkedin.com/in/lakshmi-anna-439a7a36b"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-[#141c2b] border border-white/10 rounded-2xl p-6 flex items-center gap-5 mb-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
  >

    <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center">
      <FaLinkedin className="text-cyan-400 text-2xl" />
    </div>

    <div>

      <h4 className="text-white font-bold text-xl">
        LinkedIn
      </h4>

      <p className="text-gray-400 break-all">
        linkedin.com/in/lakshmi-anna-439a7a36b
      </p>

    </div>

  </a>

  {/* GitHub */}

  <a
    href="https://github.com/annnalakshmi"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-[#141c2b] border border-white/10 rounded-2xl p-6 flex items-center gap-5 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
  >

    <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center">
      <FaGithub className="text-cyan-400 text-2xl" />
    </div>

    <div>

      <h4 className="text-white font-bold text-xl">
        GitHub
      </h4>

      <p className="text-gray-400">
        github.com/annnalakshmi
      </p>

    </div>

  </a>

</div>

</div>
  
      {/* ================= READY TO START ================= */}

      <div className="mt-24 flex justify-center">

        <div className="bg-[#141c2b] border border-white/10 rounded-3xl p-12 text-center w-full max-w-4xl">

          <h2 className="text-5xl font-bold text-white">
            Ready to Start Your Project?
          </h2>

          <p className="text-gray-400 mt-6 text-xl leading-9 max-w-3xl mx-auto">
            I'm always excited to work on new projects and collaborate with
            passionate teams. Let's build something amazing together.
          </p>

          <a
            href="https://www.linkedin.com/in/lakshmi-anna-439a7a36b"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-10 py-4 rounded-xl duration-300 shadow-[0_0_20px_#00ffff] hover:scale-105"
          >
            <Send size={20} />
            Get In Touch
          </a>

        </div>

      </div>

      {/* ================= FOOTER ================= */}

      <div className="mt-20 border-t border-white/10 pt-8 text-center">

        <p className="text-gray-400 text-lg">
          © 2025 Lakshmi. Designed & Built with ❤️ using React & Tailwind CSS.
        </p>

      </div>

    </div>

  </section>
  );
}

export default Contact;