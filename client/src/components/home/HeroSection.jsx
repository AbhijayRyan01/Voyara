import { motion } from "framer-motion";

import FloatingCard from "./FloatingCard";

import heroImage from "../../assets/hero.jpg";

const HeroSection = () => {

  return (

    <section className="relative min-h-screen overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0">

        <img
          src={heroImage}
          alt="Travel"
          className="
            w-full
            h-full
            object-cover
            scale-105
          "
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/55" />

      </div>



      {/* MAIN CONTENT */}
      <div className="
        relative
        z-10
        min-h-screen
        max-w-[1600px]
        mx-auto
        px-6
        md:px-10
        xl:px-16
        grid
        lg:grid-cols-[0.95fr_1.05fr]
        gap-10
        items-center
      ">

        {/* LEFT SIDE */}
        <motion.div

          initial={{
            opacity: 0,
            y: 50,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 1,
          }}

          className="
            pt-32
            lg:pt-0
            max-w-3xl
          "
        >

          {/* TOP TEXT */}
          <p className="
            uppercase
            tracking-[0.35em]
            text-[#7C9A7D]
            mb-6
            text-sm
            md:text-base
          ">

            Travel Beyond Destinations

          </p>



          {/* HEADING */}
          <h1 className="
            text-white
            font-bold
            leading-[0.92]

            text-5xl
            sm:text-6xl
            md:text-7xl
            xl:text-[6rem]
            2xl:text-[6.5rem]
            ">

            WHERE WILL <br />
            REALITY END <br />
            NEXT?

          </h1>



          {/* DESCRIPTION */}
          <p className="
            mt-8
            text-white/75
            text-base
            md:text-lg
            max-w-lg
            leading-relaxed
          ">

            Explore curated journeys crafted by
            verified travel experts around the world.

          </p>



          {/* BUTTONS */}
          <div className="
            flex
            flex-wrap
            items-center
            gap-5
            mt-10
          ">

            <button className="
              px-8
              py-4
              rounded-full
              bg-[#2F5D50]
              text-white
              hover:scale-105
              transition
              font-medium
            ">

              Explore Now

            </button>



            <button className="
              px-8
              py-4
              rounded-full
              border
              border-white/30
              text-white
              hover:bg-white/10
              transition
            ">

              Watch Stories

            </button>

          </div>

        </motion.div>



        {/* RIGHT SIDE */}
        <div className="
            hidden
            lg:flex
            justify-center
            items-center
            gap-5
            xl:gap-6
            ">

          {/* CARD 1 */}
          <FloatingCard
            image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            title="Bali, Indonesia"
          />



          {/* CARD 2 */}
          <FloatingCard
            image="https://images.unsplash.com/photo-1527631746610-bca00a040d60"
            title="Swiss Alps"
            className="translate-y-12"
          />



          {/* CARD 3 */}
          <FloatingCard
            image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            title="Santorini, Greece"
            className="-translate-y-8"
          />

        </div>

      </div>

    </section>
  );
};

export default HeroSection;