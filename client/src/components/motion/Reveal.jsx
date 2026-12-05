import { motion } from "framer-motion";

/* ============================================================
   REVEAL HELPERS
   Shared scroll-into-view animations so every section rises
   in the same way: up, un-blurred, slightly scaled.
============================================================ */

export const EASE = [0.22, 1, 0.36, 1];

// `custom` carries an optional delay. It is left out when unset
// so a parent's staggerChildren offset still applies.
export const riseVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.97, filter: "blur(6px)" },
  show: (delay) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE, ...(delay ? { delay } : {}) },
  }),
};

// Spread onto any motion element: <motion.div {...revealProps(0.1)} />
export const revealProps = (delay = 0, amount = 0.25) => ({
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount },
  variants: riseVariants,
  custom: delay,
});

export function Reveal({
  as = "div",
  delay = 0,
  amount = 0.25,
  className,
  style,
  children,
  ...rest
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={riseVariants}
      custom={delay}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  );
}

// Parent that staggers <RevealItem> children as they enter.
export function RevealGroup({
  as = "div",
  stagger = 0.08,
  delay = 0,
  amount = 0.2,
  className,
  style,
  children,
  ...rest
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function RevealItem({ as = "div", className, style, children, ...rest }) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component variants={riseVariants} className={className} style={style} {...rest}>
      {children}
    </Component>
  );
}

/* ============================================================
   3D TILT ENTRANCE
   Items tip up out of depth one after another. Put
   `tiltParent` on the grid/list and `tiltVariants` on each
   item (the parent also needs a perspective).
============================================================ */

export const tiltParent = (stagger = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const tiltVariants = {
  hidden: { opacity: 0, y: 44, rotateX: -16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: EASE },
  },
};

// Label that rolls to a second label on hover (bol7 nav CTA).
export function RotateLabel({ primary, secondary }) {
  return (
    <span className="cx-rotate">
      <span className="cx-rotate__a">{primary}</span>
      <span className="cx-rotate__b" aria-hidden="true">
        {secondary}
      </span>
    </span>
  );
}
