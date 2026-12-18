"""Generates a starter resume PDF at public/Srikanth_Ganji_Resume.pdf.
Replace the output with your own resume whenever you like (keep the same filename,
or update `resumeUrl` in src/data/portfolio.ts).  Run: python3 scripts/generate_resume.py"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem

ACCENT = HexColor('#4f46e5')
h1 = ParagraphStyle('h1', fontName='Helvetica-Bold', fontSize=22, leading=26)
sub = ParagraphStyle('sub', fontName='Helvetica', fontSize=10.5, leading=14, textColor=HexColor('#475569'))
h2 = ParagraphStyle('h2', fontName='Helvetica-Bold', fontSize=12, leading=16, textColor=ACCENT, spaceBefore=12, spaceAfter=4)
body = ParagraphStyle('body', fontName='Helvetica', fontSize=10, leading=14)

def bullets(items):
    return ListFlowable([ListItem(Paragraph(i, body), leftIndent=12) for i in items], bulletType='bullet', start='•', leftIndent=12)

story = [
    Paragraph('Srikanth Ganji', h1),
    Paragraph('Full Stack Developer | Java &amp; Spring Boot | React &amp; Angular', sub),
    Paragraph('Hyderabad, India · srikanthganji31@gmail.com · linkedin.com/in/srikanth-ganji-aa5a4a337 · github.com/srikanth-31', sub),
    Paragraph('Summary', h2),
    Paragraph('Product Development Engineer with 3 years of experience building enterprise applications: '
              'REST APIs and scalable backend services in Java and Spring Boot, PostgreSQL and MongoDB data '
              'modelling, Kafka-based event-driven systems, and modern Angular and React frontends.', body),
    Paragraph('Experience', h2),
    Paragraph('<b>Product Development Engineer I</b> — Phenom, Hyderabad &nbsp;&nbsp;<font color="#64748b">Feb 2024 – Present</font>', body),
    Spacer(1, 4),
    bullets([
        'Develop backend features in Java and Spring Boot for an Enterprise Resource Management product.',
        'Design, build and integrate REST APIs consumed by internal services and frontends.',
        'Design PostgreSQL schemas and optimise queries for data-heavy workflows.',
        'Build Kafka-based event-driven flows across microservices.',
        'Ship Angular and React features; resolve production bugs and performance issues.',
        'Maintain code quality with code reviews, SonarQube and Jenkins CI/CD.',
    ]),
    Paragraph('Skills', h2),
    Paragraph('<b>Backend:</b> Java, Spring Boot, REST APIs, Microservices, Kafka, JDBC', body),
    Paragraph('<b>Frontend:</b> Angular, React, TypeScript, JavaScript, HTML5, CSS3', body),
    Paragraph('<b>Databases:</b> PostgreSQL, MongoDB', body),
    Paragraph('<b>Tools &amp; DevOps:</b> Git, Maven, Jenkins, Docker, CI/CD, SonarQube', body),
    Paragraph('Education', h2),
    Paragraph('<b>B.Tech, Computer Science and Engineering</b> — ACE Engineering College', body),
]

SimpleDocTemplate('public/Srikanth_Ganji_Resume.pdf', pagesize=A4, leftMargin=48, rightMargin=48,
                  topMargin=48, bottomMargin=48, title='Srikanth Ganji — Resume', author='Srikanth Ganji').build(story)
print('wrote public/Srikanth_Ganji_Resume.pdf')
