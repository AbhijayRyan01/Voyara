import { motion } from "framer-motion";

const FloatingCard = ({
  image,
  title,
  className,
}) => {

  return (

    <motion.div

      whileHover={{
        scale: 1.05,
        y: -12,
      }}

      transition={{
        duration: 0.4,
      }}

      className={`
        relative
        w-[210px]
        xl:w-[230px]
        h-[360px]
        rounded-[32px]
        overflow-hidden
        group
        cursor-pointer
        flex-shrink-0
        ${className}
      `}
    >

      {/* IMAGE */}
      <motion.img
        src={image}
        alt={title}

        whileHover={{
          scale: 1.12,
        }}

        transition={{
          duration: 0.7,
        }}

        className="
          w-full
          h-full
          object-cover
        "
      />



      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />



      {/* CONTENT */}
      <div className="absolute bottom-8 left-6">

        <div className="flex gap-2 mb-3">

          <div className="w-2 h-2 rounded-full bg-[#7C9A7D]" />

          <div className="w-2 h-2 rounded-full bg-white/40" />

          <div className="w-2 h-2 rounded-full bg-white/40" />

        </div>

        <h3 className="text-white text-2xl font-semibold leading-snug">
          {title}
        </h3>

      </div>

    </motion.div>
  );
};

export default FloatingCard;