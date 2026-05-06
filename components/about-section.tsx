"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Quote } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-orange-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              {/* Background decorative elements */}
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-orange-300/20 rounded-full blur-2xl" />
              
              {/* Main image */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/governor.jpg"
                  alt="Pastor Umo Eno speaking at an event"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating quote card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -right-6 lg:right-auto lg:-left-6 bg-white rounded-xl shadow-xl p-5 max-w-xs z-20"
              >
                <Quote className="w-8 h-8 text-orange-500 mb-2" />
                <p className="text-gray-700 italic text-sm leading-relaxed">
                  {'"'}Together, we will build an Akwa Ibom that works for everyone — a state of prosperity, peace, and progress.{'"'}
                </p>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="font-semibold text-black text-sm">Pastor Umo Eno</div>
                  <div className="text-xs text-gray-500">Executive Governor</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
              About the Governor
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 text-balance">
              A Leader Committed to Excellence
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Pastor Umo Eno emerged as the Executive Governor of Akwa Ibom State in 2023, bringing with him 
                decades of experience in business, philanthropy, and public service. His vision for the state 
                centers on inclusive growth, sustainable development, and empowerment of all citizens.
              </p>
              <p>
                With a focus on the A.R.I.S.E. Agenda, the administration is committed to transforming 
                Akwa Ibom into a model state through strategic investments in infrastructure, human capital, 
                and economic diversification.
              </p>
            </div>

            {/* Key values */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { label: "A", full: "Agricultural Revolution" },
                { label: "R", full: "Rural Development" },
                { label: "I", full: "Industrialization" },
                { label: "S", full: "Security & Rule of Law" },
                { label: "E", full: "Education & Human Capital" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                    {item.label}
                  </div>
                  <span className="text-sm font-medium text-black">{item.full}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
