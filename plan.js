import express from 'express';
import PDFDocument from 'pdfkit';
import nodemailer from 'nodemailer';
import Plan from '../models/Plan.js';
import User from '../models/User.js';
import { authRequired } from '../middleware/auth.js';
import { generateDietPlan } from '../utils/dietGenerator.js';

const router = express.Router();

// Generate plan (optionally save if user is authenticated)
router.post('/generate', async (req, res, next) => {
  try {
    const input = req.body;
    const generated = generateDietPlan(input);

    let planDoc = null;
    if (req.headers.authorization) {
      try {
        // Use auth middleware semantics without forcing it here
        await new Promise((resolve, reject) => {
          authRequired(
            req,
            res,
            (err) => (err ? reject(err) : resolve())
          );
        });
        const user = await User.findById(req.user.id);
        if (user) {
          planDoc = await Plan.create({
            userId: user._id,
            mealPlan: generated.mealPlan,
            totalCalories: generated.totalCalories,
            protein: generated.protein
          });
        }
      } catch {
        // ignore auth failure for anonymous generation
      }
    }

    res.json({
      plan: {
        ...(planDoc ? { _id: planDoc._id } : {}),
        ...generated
      }
    });
  } catch (err) {
    next(err);
  }
});

// Generate PDF for saved plan
router.get('/pdf/:id', async (req, res, next) => {
  try {
    const plan = await Plan.findById(req.params.id).populate('userId');
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    const doc = new PDFDocument({ margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=nutriforge-plan.pdf');
    doc.pipe(res);

    doc
      .fontSize(22)
      .fillColor('#fbbf24')
      .text('NutriForge - Indian Gym Diet Plan', { align: 'center' })
      .moveDown();

    doc
      .fontSize(12)
      .fillColor('#000')
      .text(`Name: ${plan.userId?.name || 'N/A'}`)
      .text(`Email: ${plan.userId?.email || 'N/A'}`)
      .text(`Created: ${plan.createdAt.toDateString()}`)
      .moveDown();

    doc
      .fontSize(14)
      .fillColor('#000')
      .text(`Total Calories: ${plan.totalCalories} kcal`)
      .text(`Protein Target: ${plan.protein} g`)
      .moveDown();

    const sections = [
      ['Breakfast', plan.mealPlan.breakfast],
      ['Lunch', plan.mealPlan.lunch],
      ['Dinner', plan.mealPlan.dinner],
      ['Snacks', plan.mealPlan.snacks]
    ];

    sections.forEach(([title, body]) => {
      doc
        .fontSize(14)
        .fillColor('#fbbf24')
        .text(title)
        .moveDown(0.3);
      doc
        .fontSize(12)
        .fillColor('#000')
        .text(body, { align: 'left' })
        .moveDown();
    });

    doc.end();
  } catch (err) {
    next(err);
  }
});

// Email plan to user
router.post('/email', async (req, res, next) => {
  try {
    const { planId, email } = req.body;
    if (!planId || !email) {
      return res.status(400).json({ message: 'planId and email are required' });
    }
    const plan = await Plan.findById(planId).populate('userId');
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const textLines = [
      'Your NutriForge Indian Gym Diet Plan',
      '',
      `Total Calories: ${plan.totalCalories} kcal`,
      `Protein Target: ${plan.protein} g`,
      '',
      'Breakfast:',
      plan.mealPlan.breakfast,
      '',
      'Lunch:',
      plan.mealPlan.lunch,
      '',
      'Dinner:',
      plan.mealPlan.dinner,
      '',
      'Snacks:',
      plan.mealPlan.snacks
    ];

    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: email,
      subject: 'Your NutriForge Indian Gym Diet Plan',
      text: textLines.join('\n')
    });

    res.json({ message: 'Email sent' });
  } catch (err) {
    next(err);
  }
});

export default router;


