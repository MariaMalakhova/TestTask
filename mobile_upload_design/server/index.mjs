import express from 'express'
import multer from 'multer'
import cors from 'cors'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const app = express()
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok =
      file.mimetype === 'application/pdf' ||
      file.originalname?.toLowerCase().endsWith('.pdf')
    if (ok) cb(null, true)
    else cb(new Error('Only PDF files are allowed'))
  },
})

app.use(cors({ origin: true }))

app.post('/api/sign', upload.single('pdf'), async (req, res) => {
  try {
    if (!req.file?.buffer) {
      return res.status(400).json({
        error: 'No PDF file provided. Use multipart field name "pdf".',
      })
    }

    const buf = req.file.buffer
    let out = buf

    try {
      const doc = await PDFDocument.load(buf, { ignoreEncryption: true })
      const pages = doc.getPages()
      if (pages.length > 0) {
        const font = await doc.embedFont(StandardFonts.Helvetica)
        const page = pages[0]
        page.drawText('Digitally signed (mock server)', {
          x: 40,
          y: 36,
          size: 11,
          font,
          color: rgb(0.15, 0.45, 0.32),
        })
      }
      out = Buffer.from(await doc.save())
    } catch {}

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'inline; filename="signed-mock.pdf"')
    res.setHeader('X-Mock-Signature', 'true')
    res.send(out)
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Signing failed' })
  }
})

app.use((err, _req, res, _next) => {
  if (err?.message === 'Only PDF files are allowed') {
    return res.status(400).json({ error: err.message })
  }
  console.error(err)
  res.status(500).json({ error: 'Server error' })
})

const PORT = Number(process.env.PORT) || 3001
app.listen(PORT, () => {
  console.log(`Mock sign server at http://127.0.0.1:${PORT}`)
})
