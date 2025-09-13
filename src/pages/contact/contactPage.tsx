import {FunctionComponent} from 'react'
import ContactForm from './contactForm.tsx'
import {Divider} from '@nextui-org/react'

const ContactPage: FunctionComponent = () => {
  return (
    <div className="dark-theme bg-background">
      <div className="container mx-auto">
        <h1 className="text-white text-center text-6xl font-mono font-extrabold pt-10">Contact</h1>
        <ContactForm />
        <Divider />
        <div className="py-12 grid gap-10 grid-cols-1 xl:grid-cols-2 xl:p-12">
          <div className="text-white font-mono justify-self-center xl:justify-self-start xl:ms-20">
            <h2 className="text-3xl font-semibold pb-5">Address</h2>
            <p>Thomas More Kempen - Campus Lier</p>
            <p>Antwerpsestraat 99</p>
            <p>2500 Lier</p>
            <p>Belgium</p>
          </div>
          <div className="justify-self-center xl:justify-self-start sm:h-450 lg:w-[600px] lg:h-[450px] xl:me-20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2503.614991555125!2d4.563851776103724!3d51.13400933791274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c3fc7d3dedf437%3A0x98e97032e240eff9!2sThomas%20More%20-%20Campus%20Lier!5e0!3m2!1snl!2sbe!4v1731185604530!5m2!1snl!2sbe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[450px] w-[350px] md:w-[600px]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
