# Contact Form Setup Guide

Your contact form is now integrated with **EmailJS** for email notifications and **Telegram Bot API** for Telegram alerts!

## Step 1: Install EmailJS Package

```bash
npm install emailjs-com
```

## Step 2: Set Up EmailJS (Email Notifications)

1. **Create an EmailJS account**
   - Go to https://www.emailjs.com/
   - Sign up for a FREE account

2. **Create an Email Service**
   - In the dashboard, go to "Email Services"
   - Click "Add Service"
   - Select "Gmail" (or your preferred email service)
   - Follow the setup instructions

3. **Create an Email Template**
   - Go to "Email Templates"
   - Click "Create New Template"
   - Use the following template:

```
Subject: New Message from {{from_name}}

You received a new message from your portfolio:

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

Reply to: {{reply_to}}
```

4. **Get Your Credentials**
   - Go to "Account" → "API Keys"
   - Copy your **Public Key**
   - Go back and copy your **Service ID**
   - Copy your **Template ID** from the template settings

5. **Update .env.local**
   - Open `.env.local` in your project root
   - Fill in:
     ```
     VITE_EMAILJS_PUBLIC_KEY=your_public_key
     VITE_EMAILJS_SERVICE_ID=your_service_id
     VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_TO_EMAIL=punleu.business@gmail.com
     ```

## Step 3: Set Up Telegram Bot (Optional - Telegram Alerts)

1. **Create a Telegram Bot**
   - Open Telegram and search for **@BotFather**
   - Send `/start` then `/newbot`
   - Follow instructions to create your bot
   - Copy the **BOT_TOKEN** provided

2. **Get Your Chat ID**
   - Send `/start` to your newly created bot
   - Visit: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
   - Replace `<YOUR_BOT_TOKEN>` with your actual token
   - Look for `"id": <YOUR_CHAT_ID>` in the response

3. **Update .env.local**
   - Add your Telegram credentials:
     ```
     VITE_TELEGRAM_BOT_TOKEN=your_bot_token
     VITE_TELEGRAM_CHAT_ID=your_chat_id
     ```

## Step 4: Test the Form

1. Run your development server:
   ```bash
   npm run dev
   ```

2. Go to the Contact section and submit a test message

3. You should receive:
   - ✅ An email in your inbox
   - ✅ A Telegram message on your bot

## Troubleshooting

**Not receiving emails?**
- Check that you've connected your email service in EmailJS dashboard
- Verify your template ID is correct
- Check browser console for errors

**Not receiving Telegram messages?**
- Make sure you've sent `/start` to your bot first
- Verify BOT_TOKEN and CHAT_ID are correct
- Check that the bot has permission to send messages

**Environment variables not loading?**
- Restart your dev server after updating .env.local
- Make sure the file is in the project root directory

## Important Security Note

⚠️ **Never commit `.env.local` to GitHub!**
- Add `.env.local` to your `.gitignore`
- Keep your API keys private
