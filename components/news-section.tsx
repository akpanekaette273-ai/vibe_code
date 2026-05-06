"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

const newsItems = [
  {
    date: "April 28, 2026",
    category: "Infrastructure",
    title: "Governor Commissions New Ring Road Connecting Three LGAs",
    excerpt: "The 45km road project will enhance transportation and boost economic activities in the region.",
  },
  {
    date: "April 20, 2026",
    category: "Health",
    title: "Free Medical Outreach Reaches 50,000 Citizens",
    excerpt: "State-sponsored healthcare program provides free consultations and medications across rural communities.",
  },
  {
    date: "April 15, 2026",
    category: "Education",
    title: "2,000 Students Awarded Scholarship for Higher Education",
    excerpt: "Annual scholarship scheme continues to support brilliant indigenes pursuing studies globally.",
  },
]

export function NewsSection() {
  return (
    <section className="py-20 md:py-28 bg-black text-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium mb-4">
              Latest Updates
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
              News & Announcements
            </h2>
          </div>
          <Button variant="outline" className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10 w-fit">
            View All News
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-white/5 border-white/10 h-full hover:bg-white/10 transition-colors group cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                    <Calendar className="w-4 h-4" />
                    {item.date}
                    <span className="mx-2">•</span>
                    <span className="text-orange-400">{item.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.excerpt}
                  </p>
                  <div className="mt-4 flex items-center text-orange-400 text-sm font-medium group-hover:translate-x-2 transition-transform">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
