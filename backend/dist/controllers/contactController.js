"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.submitContactForm = submitContactForm;
async function submitContactForm(req, res) {
    try {
        const { name, email, subject, message, type } = req.body; // type: feedback, bug, support, feature
        if (!name || !email || !message || !type) {
            return res.status(400).json({ error: 'Name, email, message, and form type are required' });
        }
        console.log(`[Support Form Submission] Type: ${type.toUpperCase()}`);
        console.log(`From: ${name} <${email}>`);
        console.log(`Subject: ${subject || 'No Subject'}`);
        console.log(`Content: ${message}`);
        console.log(`Forwarding request notification to admin inbox: vineethgaming015@gmail.com`);
        // In a real system, you would integrate Nodemailer or SendGrid here.
        // For production-readiness, we log it and send a simulated successful response.
        return res.status(200).json({
            message: 'Thank you! Your submission has been received. Our team will contact you at ' + email + ' if required.',
            details: {
                forwardedTo: 'vineethgaming015@gmail.com',
                ticketId: 'STX-' + Math.floor(Math.random() * 90000 + 10000),
            }
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
