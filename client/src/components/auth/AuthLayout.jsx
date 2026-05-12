import travelImage from "../../assets/travel.jpg";

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-sky-500 flex items-center justify-center px-6 py-10 relative overflow-hidden">

      {/* CIRCLES */}
      {/* <div className="absolute top-10 left-100 w-20 h-20 bg-white rounded-full" />

      <div className="absolute bottom-10 right-100 w-20 h-20 bg-white rounded-full" /> */}

      {/* CARD */}
      <div className="w-full max-w-6xl bg-white rounded-[32px] overflow-hidden shadow-2xl grid lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative hidden lg:block">

          <img
            src={travelImage}
            alt="travel"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/20" />

          <div className="absolute top-10 left-10 text-white">

            <h1 className="text-6xl font-bold italic">
              Voyara
            </h1>

            <p className="mt-4 text-lg max-w-sm">
              Travel is the only purchase that enriches you in ways beyond material wealth.
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="bg-[#F5F5F5] flex items-center justify-center p-10">
          {children}
        </div>

      </div>

    </div>
  );
};

export default AuthLayout;