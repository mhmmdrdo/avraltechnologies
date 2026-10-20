'use client'

import * as React from 'react'
import { motion, useReducedMotion, AnimatePresence, type Variants } from 'motion/react'
import BalancerComponent, { Balancer as NamedBalancer } from 'react-wrap-balancer'

const Balancer = (NamedBalancer ||
  (BalancerComponent as any)?.Balancer ||
  BalancerComponent) as React.ComponentType<{ children?: React.ReactNode; className?: string }>

import { cn } from '@/lib/utils'

import { Cta, type CtaProps } from '@/components/ui/hero-10-utils/cta'

export interface Hero10Props {
  title: string
  titleLine2Prefix?: string
  titleHighlight?: string
  rotatingWords?: string[]
  description: string
  socialProof?: string
  images: string[]
  imageAlts?: string[]
  animation?: 'none' | 'subtle'
  primaryCTA: CtaProps
  secondaryCTA?: CtaProps
  variant?: 'standard' | 'compact'
  cardAspect?: string
  titleClassName?: string
  highlightClassName?: string
}

const variantStyles = {
  standard: {
    section: 'pt-4 pb-8 sm:pt-10 sm:pb-16',
    title: 'text-[clamp(1.35rem,4.2vw,2.75rem)] font-black tracking-tight leading-[1.18]',
    description: 'max-w-xl text-[clamp(0.875rem,2vw,1.0625rem)] font-normal text-[#3F3F46]',
    header: 'gap-2 sm:gap-3.5',
    content: 'gap-4 sm:gap-6',
    fan: 'max-w-4xl sm:max-w-5xl',
    fanCard: 'aspect-video',
  },
  compact: {
    section: 'pt-3 pb-6 sm:pt-8 sm:pb-12',
    title: 'text-[clamp(1.2rem,3.8vw,2.25rem)] font-black tracking-tight leading-[1.2]',
    description: 'max-w-lg text-[clamp(0.8125rem,1.8vw,0.9375rem)] font-normal text-[#3F3F46]',
    header: 'gap-2 sm:gap-2.5',
    content: 'gap-3.5 sm:gap-5',
    fan: 'max-w-3xl sm:max-w-4xl',
    fanCard: 'aspect-video',
  },
} as const

const fanSlots = [
  { width: 'w-[44%] sm:w-[46%]', layout: '-mr-10 sm:-mr-20 z-10', rotate: -6, x: 40, ty: 18 },
  { width: 'w-[52%] sm:w-[54%]', layout: 'z-20', rotate: 0, x: 0, ty: -8 },
  { width: 'w-[44%] sm:w-[46%]', layout: '-ml-10 sm:-ml-20 z-10', rotate: 6, x: -40, ty: 18 },
]

const fanContainer: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.4,
      delayChildren: 0.5,
      staggerChildren: 0.1,
    },
  },
}

const fanCard: Variants = {
  hidden: (slot: (typeof fanSlots)[number]) => ({
    x: slot.x,
    rotate: slot.rotate,
    y: slot.ty,
  }),
  visible: (slot: (typeof fanSlots)[number]) => ({
    x: 0,
    rotate: slot.rotate,
    y: slot.ty,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

function Reveal({
  active,
  variants,
  className,
  children,
}: Readonly<{
  active: boolean
  variants?: Variants
  className?: string
  children: React.ReactNode
}>) {
  if (!active) return <div className={className}>{children}</div>

  return (
    <motion.div variants={variants ?? item} className={className}>
      {children}
    </motion.div>
  )
}

function ImageFan({
  images,
  imageAlts,
  cardAspect,
  animate,
}: Readonly<{
  images: string[]
  imageAlts?: string[]
  cardAspect: string
  animate: boolean
}>) {
  return (
    <motion.div
      className="relative flex w-full items-center justify-center pt-1 sm:pt-3"
      variants={fanContainer}
      initial={animate ? 'hidden' : false}
      whileInView={animate ? 'visible' : undefined}
      animate={animate ? undefined : 'visible'}
      viewport={{ once: true, margin: '-80px' }}
    >
      {images.slice(0, 3).map((src, i) => {
        const slot = fanSlots[i] ?? fanSlots[1]
        return (
          <motion.div
            key={src}
            custom={slot}
            variants={fanCard}
            className={cn(
              'relative shrink-0 overflow-hidden rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl border border-black/10 bg-white transition-transform duration-300 hover:scale-[1.02] hover:z-30',
              cardAspect,
              slot.width,
              slot.layout,
            )}
          >
            <img
              src={src}
              alt={imageAlts?.[i] ?? ''}
              decoding="async"
              className="size-full object-cover"
            />
          </motion.div>
        )
      })}
    </motion.div>
  )
}

export function Hero10({
  title,
  titleLine2Prefix,
  titleHighlight,
  rotatingWords,
  description,
  socialProof,
  images,
  imageAlts,
  animation = 'none',
  primaryCTA,
  secondaryCTA,
  variant = 'standard',
  cardAspect,
  titleClassName,
  highlightClassName,
}: Readonly<Hero10Props>) {
  const reduce = useReducedMotion()
  const animate = animation === 'subtle' && !reduce
  const vs = variantStyles[variant]

  const [rotatingIndex, setRotatingIndex] = React.useState(0)

  React.useEffect(() => {
    if (!rotatingWords || rotatingWords.length <= 1) return
    const interval = setInterval(() => {
      setRotatingIndex((prev) => (prev + 1) % rotatingWords.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [rotatingWords])

  const titleElement = title && (
    <h1
      className={cn(
        'text-[#141416] font-sans font-black tracking-tight text-balance',
        vs.title,
        titleClassName,
      )}
    >
      <Balancer>
        <span className="block">{title}</span>
        {rotatingWords && rotatingWords.length > 0 ? (
          <span className="relative inline-flex items-center justify-center overflow-hidden align-baseline [clip-path:inset(-0.25em_0_-0.25em_0)] min-h-[1.25em]">
            <AnimatePresence mode="wait">
              <motion.span
                key={rotatingWords[rotatingIndex]}
                initial={{ y: 26, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -26, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className={cn('inline-block text-[#0B7D4E]', highlightClassName)}
              >
                {rotatingWords[rotatingIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        ) : (
          (titleLine2Prefix || titleHighlight) && (
            <>
              {titleLine2Prefix && <span>{titleLine2Prefix} </span>}
              {titleHighlight && (
                <span className={cn('text-[#0B7D4E]', highlightClassName)}>
                  {titleHighlight}
                </span>
              )}
            </>
          )
        )}
      </Balancer>
    </h1>
  )

  const descriptionElement = description && (
    <p className={cn('font-sans leading-relaxed text-[#3F3F46]', vs.description)}>
      <Balancer>{description}</Balancer>
    </p>
  )

  const ctasElement = (primaryCTA?.ctaEnabled || secondaryCTA?.ctaEnabled) && (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {primaryCTA?.ctaEnabled && <Cta cta={primaryCTA} />}
      {secondaryCTA?.ctaEnabled && (
        <Cta
          cta={{ ...secondaryCTA, variant: secondaryCTA.variant ?? 'outline' }}
        />
      )}
    </div>
  )

  const socialProofElement = socialProof && (
    <p className="text-muted-foreground text-xs font-medium">{socialProof}</p>
  )

  const mediaElement = images?.length ? (
    <ImageFan
      images={images}
      imageAlts={imageAlts}
      cardAspect={cardAspect ?? vs.fanCard}
      animate={animate}
    />
  ) : null

  return (
    <section className="bg-background relative isolate w-full overflow-hidden">
      <motion.div
        className={cn(
          'relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 sm:px-6 text-center',
          vs.section,
          vs.content,
        )}
        variants={animate ? container : undefined}
        initial={animate ? 'hidden' : false}
        whileInView={animate ? 'visible' : undefined}
        viewport={{ once: true, margin: '-80px' }}
      >
        <Reveal
          active={animate}
          className={cn(
            'flex w-full max-w-4xl flex-col items-center',
            vs.header,
          )}
        >
          {titleElement}
          {descriptionElement}
        </Reveal>

        <Reveal active={animate} className="flex flex-col items-center gap-3">
          {ctasElement}
          {socialProofElement}
        </Reveal>

        <div className={cn('mx-auto w-full', vs.fan)}>{mediaElement}</div>
      </motion.div>
    </section>
  )
}

export default Hero10;
