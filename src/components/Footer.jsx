// function Footer() {

//   return (
//     <footer className="border-t border-slate-800 mt-20">

//       <div className="max-w-7xl mx-auto px-8 py-12">

//         <div className="flex flex-col md:flex-row justify-between items-center gap-8">

//           <div>
//             <h2 className="gradient-text text-3xl font-bold">
//               Funngro+
//             </h2>

//             <p className="text-slate-500 mt-3">
//               Helping students earn, learn and grow.
//             </p>
//           </div>

//           <div className="flex gap-6">

//             <a
//               href="https://linkedin.com"
//               className="text-slate-400 hover:text-green-400"
//             >
//               LinkedIn
//             </a>

//             <a
//               href="https://instagram.com"
//               className="text-slate-400 hover:text-green-400"
//             >
//               Instagram
//             </a>

//             <a
//               href="https://github.com"
//               className="text-slate-400 hover:text-green-400"
//             >
//               GitHub
//             </a>

//           </div>

//         </div>

//         <div className="border-t border-slate-800 mt-8 pt-6 text-center text-slate-500">
//           © 2026 Funngro Redesign
//         </div>

//       </div>

//     </footer>
//   );
// }

// export default Footer;

function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-20">

      <div className="max-w-7xl mx-auto px-8 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}

          <div>
            <h2 className="gradient-text text-3xl font-bold">
              Funngro+
            </h2>

            <p className="text-slate-500 mt-4">
              Helping students earn, learn and grow.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-slate-400">

              <a href="/">Teen</a>

              <a href="/company">Company</a>

              <a href="#">Stories</a>

              <a href="#">About</a>

            </div>
          </div>

          {/* {Resourses} */}

          <div>
            <h3 className="font-semibold mb-4">
              Resources
            </h3>

            <div className="flex flex-col gap-2 text-slate-400">

              <a href="#">
                Careers
              </a>

              <a href="#">
                Help Center
              </a>

              <a href="#">
                Privacy Policy
              </a>

              <a href="#">
                Terms & Conditions
              </a>

            </div>
          </div>
            
          {/* for companies */}
          <div>
            <h3 className="font-semibold mb-4">
              For Companies
            </h3>

            <div className="flex flex-col gap-2 text-slate-400">

              <a href="#">
                Hire Talent
              </a>

              <a href="#">
                Post Projects
              </a>

              <a href="#">
                Success Stories
              </a>

              <a href="#">
                Partner With Us
              </a>

            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">
          © 2026 Funngro Redesign
        </div>

      </div>

    </footer>
  );
}

export default Footer;