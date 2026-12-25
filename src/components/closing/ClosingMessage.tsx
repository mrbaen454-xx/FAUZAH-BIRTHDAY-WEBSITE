import { motion } from 'framer-motion'
import {
  EDITORIAL_VIEWPORT,
  staggerContainer,
  staggerItem,
} from '../../lib/animations'

interface ClosingMessageProps {
  messages: readonly string[]
  signatureIntro: string
  signatureName: string
}

export function ClosingMessage({
  messages,
  signatureIntro,
  signatureName,
}: ClosingMessageProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={EDITORIAL_VIEWPORT}
      className="space-y-6"
    >
      <div className="editorial-reading space-y-4 text-body-lg text-foreground/90 sm:space-y-5">
        {messages.map((line, index) => {
          const isEmphasisLine = index >= messages.length - 2
          return (
            <motion.p
              key={line}
              variants={staggerItem}
              className={
                isEmphasisLine
                  ? 'font-display text-2xl italic leading-snug text-secondary sm:text-[1.75rem]'
                  : undefined
              }
            >
              {line}
            </motion.p>
          )
        })}
      </div>

      <motion.div variants={staggerItem} className="pt-6">
        <p className="font-display text-xl text-foreground/85 sm:text-2xl">
          {signatureIntro}
        </p>
        <p className="mt-1.5 font-display text-3xl italic text-secondary sm:text-4xl">
          {signatureName}
        </p>
      </motion.div>
    </motion.div>
  )
}
