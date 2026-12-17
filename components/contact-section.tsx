"use client"

import { useLanguage } from "./language-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MapPin } from "lucide-react"

export default function ContactSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-12">
      <h2 className="text-3xl font-bold text-[#2C3E50] dark:text-white mb-8">{t("contact.title")}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="flex flex-col items-center p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
          <Mail className="h-10 w-10 text-[#E67E22] mb-4" />
          <CardHeader className="p-0 mb-2">
            <CardTitle className="text-xl font-semibold text-[#2C3E50]">{t("contact.email")}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <a href={`mailto:${t("contact.email.value")}`} className="text-[#7F8C8D] hover:underline">
              {t("contact.email.value")}
            </a>
          </CardContent>
        </Card>

        <Card className="flex flex-col items-center p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
          <MapPin className="h-10 w-10 text-[#E67E22] mb-4" />
          <CardHeader className="p-0 mb-2">
            <CardTitle className="text-xl font-semibold text-[#2C3E50]">{t("contact.address")}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <address className="whitespace-pre-line not-italic text-[#7F8C8D]">{t("contact.address.value")}</address>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
