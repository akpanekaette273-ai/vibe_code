"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-orange-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 text-balance">
              Contact the Governor&apos;s Office
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We are committed to open governance and value your feedback. Reach out to us with your 
              questions, suggestions, or concerns.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  title: "Office Address",
                  content: "Government House, Wellington Bassey Way, Uyo, Akwa Ibom State",
                },
                {
                  icon: Phone,
                  title: "Phone Number",
                  content: "+234 (0) 802 XXX XXXX",
                },
                {
                  icon: Mail,
                  title: "Email Address",
                  content: "info@akwaibomstate.gov.ng",
                },
                {
                  icon: Clock,
                  title: "Office Hours",
                  content: "Monday - Friday: 8:00 AM - 5:00 PM",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-8 lg:p-10"
          >
            <h3 className="text-xl font-bold text-black mb-6">Send a Message</h3>
            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <Input placeholder="Enter your first name" className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <Input placeholder="Enter your last name" className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <Input type="email" placeholder="Enter your email" className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <Input placeholder="What is this regarding?" className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Write your message here..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 resize-none"
                />
              </div>
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6">
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
