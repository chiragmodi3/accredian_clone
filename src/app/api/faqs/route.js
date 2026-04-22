import { NextResponse } from 'next/server';

export async function GET() {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const faqs = [
        {
            id: 1,
            q: "What types of corporate training programs does Accredian offer?",
            a: "Accredian offers a wide range of corporate training programs customized to meet your enterprise needs, including executive programs, technical upskilling, and leadership development across various domains.",
            category: "course"
        },
        {
            id: 2,
            q: "What domain specializations are available?",
            a: "We cover fields such as Generative AI, Product Management, Tech & Data, Operations, and specific industry labs like Fintech. Our programs are designed to provide specialized knowledge applicable to real-world business challenges.",
            category: "course"
        },
        {
            id: 3,
            q: "Is the delivery mode online or offline?",
            a: "We offer highly flexible delivery modes. Depending on your enterprise requirements, we can conduct sessions 100% online, entirely on-premise (offline), or in a hybrid format.",
            category: "delivery"
        },
        {
            id: 4,
            q: "Do you offer post-training support?",
            a: "Yes, all our enterprise programs come with dedicated post-training support, access to our LMS platform, and periodic review sessions to ensure maximum ROI.",
            category: "misc"
        }
    ];

    return NextResponse.json(faqs);
}