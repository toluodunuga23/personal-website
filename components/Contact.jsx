import React, { useEffect } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { set, useForm } from "react-hook-form"
import { z } from "zod"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Mail } from 'lucide-react'


const Contact = () => {
    const [showSuccess, setShowSuccess] = React.useState(false);
    const [submitting, setSubmitting] = React.useState(false);
    // Fixed Zod schema with correct syntax
    const formSchema = z.object({
        name: z.string().min(2, {
            message: "Name must be at least 2 characters.",
        }).nonempty("Please Enter Your Name"),

        email: z.string().email({
            message: "Please enter a valid email address.",
        }).nonempty("Please Enter Your Email"),

        message: z.string().min(10, {
            message: "Message must be at least 10 characters.",
        }).nonempty("Please Enter Your Message"),
    })


    // Use just one useForm instance with zodResolver
    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    })

    useEffect(() => {
        if (showSuccess) {
            const timer = setTimeout(() => {
                setShowSuccess(false);
            }, 5000); // Hide after 5 seconds

            return () => clearTimeout(timer);
        }
    }
        , [showSuccess]);


    // Define submit handler
    async function onSubmit(values) {
        console.log(values);
        setSubmitting(true); // Set submitting to true at the start
        try {
            const response = await fetch("/api/sheets", {
                method: "POST",
                body: JSON.stringify(values),
                headers: {
                    'Content-Type': 'application/json',
                },
            });
    
            if (response.ok) {
                setShowSuccess(true);
                form.reset();
            } else {
                setShowSuccess(false);
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setShowSuccess(false);
            alert("An error occurred. Please try again later.");
        } finally {
            setSubmitting(false); // Reset submitting state after completion
        }
    }

    return (
        <div className="max-w-5xl mx-auto flex-col items-center justify-center mt-10 h-48" id="contact">
            <h1 className="font-Ovo text-3xl text-center">Contact Me</h1>
            <div className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" />
                <p className="text-center">
                   tolu.inquiries@gmail.com
                </p>
            </div>

            {/* <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field}) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter Your Name" className="w-[300px]" {...field} />
                                    </FormControl>
                             {form?.formState?.errors?.name?.type==="too_small"?<FormMessage />:<div className="h-8"></div>}
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input type="email" placeholder="Email" className="w-[300px]" {...field} />
                                    </FormControl>
                                    {form?.formState?.errors?.email?.type==="invalid_string"?<FormMessage />:<div className="h-8"></div>}
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="max-w-[600px] gap-1.5 justify-center items-center mx-auto">
                        <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Your message</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Type your message here." {...field} />
                                    </FormControl>
                                    {form?.formState?.errors?.message?.type==="too_small"?<FormMessage />:<div className="h-8"></div>}
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="flex items-center justify-center">
                        <Button type="submit" disabled={submitting}>{submitting? "Submitting...":"Submit"}</Button>
                    </div>
                </form>
            </Form> */}

            {showSuccess && <Alert className="w-[400px] mx-auto mt-10 border-2 border-green-500 bg-green-50">
                <AlertTitle>Form Submitted Successfully!</AlertTitle>
            </Alert>}

        </div>
    )
}

export default Contact