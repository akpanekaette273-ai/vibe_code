"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, GraduationCap, Heart, Leaf, Factory, Users } from "lucide-react"

const initiatives = [
  {
    icon: Building2,
    title: "Infrastructure Development",
    description: "Building world-class roads, bridges, and public facilities to connect communities and drive economic growth.",
    color: "bg-orange-500",
  },
  {
    icon: GraduationCap,
    title: "Education & Youth Empowerment",
    description: "Investing in quality education, scholarships, and skills acquisition programs for the next generation.",
    color: "bg-black",
  },
  {
    icon: Heart,
    title: "Healthcare For All",
    description: "Expanding healthcare infrastructure and ensuring accessible, affordable medical services across all LGAs.",
    color: "bg-orange-600",
  },
  {
    icon: Leaf,
    title: "Agriculture & Food Security",
    description: "Transforming agriculture through modern farming techniques and support for local farmers.",
    color: "bg-black",
  },
  {
    icon: Factory,
    title: "Industrialization",
    description: "Creating industrial hubs and supporting SMEs to boost employment and economic diversification.",
    color: "bg-orange-500",
  },
  {
    icon: Users,
    title: "Social Welfare",
    description: "Implementing social protection programs to support vulnerable groups and reduce poverty.",
    color: "bg-orange-600",
  },
]

export function InitiativesSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
            Key Focus Areas
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 text-balance">
            Transforming Akwa Ibom
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Strategic initiatives driving sustainable development and improving the quality of life for all citizens.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <CardContent className="p-6">
                  <div className={`w-14 h-14 ${item.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
