import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Book, Heart, Users, Target, Shield, FileText } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function AboutPage() {
  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">About ReadAbility</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Empowering readers of all abilities through innovative accessibility tools and engaging learning experiences
        </p>
      </div>

      {/* Mission Section */}
      <Card className="mb-8 border-2">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">Our Mission</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p className="text-lg leading-relaxed">
            ReadAbility is dedicated to making reading accessible to everyone, regardless of their abilities or learning styles. We believe that literacy is a fundamental right, and our platform provides the tools and resources needed to develop strong reading skills in an inclusive, supportive environment.
          </p>
          <p className="text-lg leading-relaxed">
            Through innovative technology like text-to-speech, speech-to-text, and interactive learning games, we're breaking down barriers and creating opportunities for learners of all ages and abilities to discover the joy of reading.
          </p>
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card className="text-center">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-chart-1/20 flex items-center justify-center mx-auto mb-3">
              <Book className="h-6 w-6 text-chart-1" />
            </div>
            <CardTitle>Accessible Tools</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base">
              Powerful text-to-speech and speech-to-text features designed for all users
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-chart-2/20 flex items-center justify-center mx-auto mb-3">
              <Heart className="h-6 w-6 text-chart-2" />
            </div>
            <CardTitle>Engaging Learning</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base">
              Interactive games that make reading practice fun and effective
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-chart-3/20 flex items-center justify-center mx-auto mb-3">
              <Users className="h-6 w-6 text-chart-3" />
            </div>
            <CardTitle>For Everyone</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base">
              Designed to support learners of all ages, abilities, and backgrounds
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Terms and Conditions */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <FileText className="h-6 w-6 text-accent" />
            </div>
            <CardTitle className="text-2xl">Terms and Conditions</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-semibold">
                1. Acceptance of Terms
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  By accessing and using ReadAbility, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our service.
                </p>
                <p>
                  These terms apply to all visitors, users, and others who access or use the service.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-semibold">
                2. Use of Service
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  ReadAbility provides educational tools and resources for improving reading skills. The service is provided "as is" and is intended for personal, non-commercial use.
                </p>
                <p>
                  You agree to use the service only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment of the service.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg font-semibold">
                3. Privacy and Data
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  ReadAbility respects your privacy. All speech recognition and text-to-speech processing happens locally in your browser. We do not store or transmit your voice data or text content to external servers.
                </p>
                <p>
                  Theme preferences and game progress may be stored locally in your browser's storage for your convenience.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-lg font-semibold">
                4. Accessibility Features
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  Our accessibility features rely on browser capabilities. The availability and quality of text-to-speech and speech-to-text features may vary depending on your browser, device, and operating system.
                </p>
                <p>
                  We recommend using modern, up-to-date browsers for the best experience.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-lg font-semibold">
                5. Intellectual Property
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  The service and its original content, features, and functionality are owned by ReadAbility and are protected by international copyright, trademark, and other intellectual property laws.
                </p>
                <p>
                  You may not reproduce, distribute, modify, or create derivative works of any content from the service without express written permission.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger className="text-lg font-semibold">
                6. Limitation of Liability
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  ReadAbility shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
                </p>
                <p>
                  While we strive to provide accurate and helpful educational content, we make no warranties about the completeness, reliability, or accuracy of the information provided.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
              <AccordionTrigger className="text-lg font-semibold">
                7. Changes to Terms
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  We reserve the right to modify or replace these terms at any time. If a revision is material, we will provide notice prior to any new terms taking effect.
                </p>
                <p>
                  Your continued use of the service after any changes constitutes acceptance of those changes.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8">
              <AccordionTrigger className="text-lg font-semibold">
                8. Contact Information
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  If you have any questions about these Terms and Conditions, please contact us through the appropriate channels provided on our platform.
                </p>
                <p>
                  We are committed to addressing your concerns and providing support for all users.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      {/* Privacy Notice */}
      <Card className="border-2 border-primary/30 bg-primary/5">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-primary" />
            <CardTitle>Privacy First</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          <p className="text-base leading-relaxed">
            Your privacy is important to us. All speech processing happens locally in your browser - we never send your voice or text data to external servers. Your learning journey is private and secure.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
