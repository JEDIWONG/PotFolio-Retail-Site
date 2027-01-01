import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography
} from "@mui/material";

import { OutboundRounded } from "@mui/icons-material";

const faqItems = [
    {
        question: "Do you deliver plants across Malaysia?",
        answer: "Yes! Pot Folio offers delivery across Malaysia. We carefully package our plants to ensure they arrive at your doorstep in the best possible condition."
    },
    {
        question: "How do I take care of my houseplants?",
        answer: "Each plant has different care requirements. We recommend checking its sunlight, watering, and humidity needs. Our team is always happy to help you find the right care routine."
    },
    {
        question: "Are your plants safe during delivery?",
        answer: "Absolutely! We carefully prepare and package our plants to minimise movement and damage during transportation, helping them arrive healthy and ready for their new home."
    },
    {
        question: "Can I order plant pots and fertilizers together with plants?",
        answer: "Of course! You can explore our curated selection of plant pots, fertilizers, and other plant care essentials to complement your plants."
    }
];

const HomeFaqSection = () => {
    return (
        <div className="mx-10 my-10">
            <h1 className="text-[68px] font-bold text-center mb-10">
                FAQ
            </h1>

            <div className="mx-10 flex flex-col gap-5">
                {faqItems.map((item, index) => (
                    <Accordion
                        key={index}
                        elevation={0}
                        className="!border !border-black !rounded-4xl p-5 before:hidden"
                    >
                        <AccordionSummary
                            expandIcon={<OutboundRounded fontSize="large" className="text-black"/>}
                        >
                            <Typography className="!font-bold !text-2xl">
                                {item.question}
                            </Typography>
                        </AccordionSummary>

                        <AccordionDetails>
                            <Typography className="!text-gray-500">
                                {item.answer}
                            </Typography>
                        </AccordionDetails>
                    </Accordion>
                ))}
            </div>
        </div>
    );
};

export default HomeFaqSection;