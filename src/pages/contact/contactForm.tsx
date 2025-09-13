import {FunctionComponent, useState} from 'react'
import {Button, Input, Textarea} from '@nextui-org/react'
import {useForm, SubmitHandler} from 'react-hook-form'

type ContactRequestDetails = {
  firstName: string
  lastName: string
  email: string
  message: string
}

const ContactForm: FunctionComponent = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: {errors, isSubmitting},
  } = useForm<ContactRequestDetails>()
  const [isVisibleThankYouMessage, setIsVisibleThankYouMessage] = useState<boolean>(false)

  const onSubmit: SubmitHandler<ContactRequestDetails> = async input => {
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsVisibleThankYouMessage(true)
    console.log(input) // De data moet hier eigenlijk naar een server gestuurd worden
    reset()
  }

  return (
    <div className="grid-cols-1 my-12 mx-5 xl:mx-80 rounded-lg border-1 border-secondary shadow-xl shadow-cyan-500/50">
      <form method="post" encType="multipart/form-data" onSubmit={handleSubmit(onSubmit)}>
        <div className="p-5 grid grid-cols-1 gap-4 xl:grid-cols-12">
          <Input
            isRequired
            type="text"
            id="firstname"
            label="First name"
            placeholder="Enter your first name"
            defaultValue=""
            variant="bordered"
            className="lg:col-span-5 text-white"
            {...register('firstName', {
              required: 'First name is required',
            })}
            isInvalid={!!errors.firstName}
            errorMessage={errors.firstName ? errors.firstName.message : ''}
          />
          <Input
            isRequired
            id="lastName"
            type="text"
            label="Last name"
            placeholder="Enter your last name"
            defaultValue=""
            variant="bordered"
            className="lg:col-span-7 text-white"
            {...register('lastName', {
              required: 'Last name is required',
            })}
            isInvalid={!!errors.lastName}
            errorMessage={errors.lastName ? errors.lastName.message : ''}
          />
        </div>
        <Input
          isRequired
          id="email"
          type="email"
          label="Email address"
          placeholder="Enter your e-mail address"
          defaultValue=""
          variant="bordered"
          className="p-5 text-white"
          {...register('email', {
            required: 'Email is required',
            validate: value => {
              if (value.match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+.[A-Z]{2,4}$/i) === null) {
                return 'Incorrect email format'
              }
              return true
            },
          })}
          isInvalid={!!errors.email}
          errorMessage={errors.email ? errors.email.message : ''}
        />
        <Textarea
          id="message"
          label="Message"
          variant="bordered"
          placeholder="Enter your message here"
          minRows={5}
          className="p-5 text-white"
          {...register('message', {
            required: false,
          })}
        />
        <div className="flex mb-5">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="bg-gradient-to-tr from-pink-500 to-cyan-400 text-white font-semibold shadow-lg mx-auto min-w-48">
            {isSubmitting ? 'Sending...' : 'Send'}
          </Button>
        </div>
      </form>
      {isVisibleThankYouMessage ? (
        <div className={`p-5 font-mono text-lg text-center`}>
          <p>Thanks for your message!</p>
          <p>We handle your request and revert to you within the shortest delay.</p>
        </div>
      ) : null}
    </div>
  )
}

export default ContactForm
