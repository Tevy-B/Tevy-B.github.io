"""Generate the public US Letter résumé with ReportLab and Open Sans."""
import argparse
import re
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate


def build(output, font_dir):
    for face in ("Regular", "Bold"):
        pdfmetrics.registerFont(TTFont(face, str(font_dir / f"OpenSans-{face}.ttf")))
    pdfmetrics.registerFontFamily("Regular", normal="Regular", bold="Bold")

    ink = HexColor("#202b26")
    green = HexColor("#174b39")
    muted = HexColor("#45554c")
    rule = HexColor("#b2c2b6")
    styles = {
        "name": ParagraphStyle("Name", fontName="Bold", fontSize=29, leading=34, textColor=green),
        "focus": ParagraphStyle("Focus", fontName="Bold", fontSize=11.5, leading=16, textColor=green),
        "contact": ParagraphStyle("Contact", fontName="Regular", fontSize=9.5, leading=14, textColor=muted, spaceBefore=3),
        "summary": ParagraphStyle("Summary", fontName="Regular", fontSize=10.5, leading=14, textColor=ink, spaceBefore=7),
        "section": ParagraphStyle("Section", fontName="Bold", fontSize=10, leading=13, textColor=green, spaceBefore=10, spaceAfter=3),
        "role": ParagraphStyle("Role", fontName="Regular", fontSize=10.5, leading=14, textColor=ink, spaceBefore=5, spaceAfter=2),
        "bullet": ParagraphStyle("Bullet", fontName="Regular", fontSize=10, leading=13, textColor=ink, leftIndent=11, bulletIndent=0, spaceAfter=2),
        "detail": ParagraphStyle("Detail", fontName="Regular", fontSize=10, leading=13, textColor=ink, spaceAfter=3),
    }
    story = []

    def add(text, style):
        story.append(Paragraph(text, styles[style]))

    def section(title):
        add(title, "section")
        story.append(HRFlowable(width="100%", thickness=.65, color=rule, spaceAfter=3))

    def role(organization, position, dates, *bullets, evidence=None):
        heading = f"<b>{escape(organization)}</b> | {escape(position)} | {escape(dates)}"
        paragraphs = [Paragraph(heading, styles["role"])]
        for bullet in bullets:
            marked = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", escape(bullet))
            paragraphs.append(Paragraph(marked, styles["bullet"], bulletText="•"))
        if evidence:
            label, url = evidence
            link = f'<a href="{escape(url)}" color="#174b39"><b><u>{escape(label)}</u></b></a>'
            paragraphs.append(Paragraph(link, styles["bullet"], bulletText="•"))
        story.append(KeepTogether(paragraphs))

    add("Tevy Bong", "name")
    add("Product Management &amp; Strategy", "focus")
    add(
        'Greater Boston, MA | <a href="mailto:sethatevy98@gmail.com">sethatevy98@gmail.com</a>'
        ' | <a href="https://www.linkedin.com/in/tevy-bong-a68019180/" color="#174b39"><u>LinkedIn</u></a>'
        ' | <a href="https://tevy-b.github.io/" color="#174b39"><u>Portfolio</u></a>',
        "contact",
    )
    add(
        "Product management experience across enterprise investment technology and early-stage SaaS. "
        "Lead customer discovery and MVP scoping, shape roadmap priorities, and validate releases.",
        "summary",
    )

    section("EXPERIENCE")
    role(
        "Fidelity Investments", "Full Stack Software Engineer", "Jul 2022–Present",
        "Drive requirements analysis, solution design, and **cross-functional delivery** for trading and cash management technology in Fidelity’s $1.7T+ money market business.",
        "Shape **roadmap and backlog priorities** with product owners by weighing business value, technical feasibility, and dependencies. Write user stories and acceptance criteria.",
        "Coordinate **user acceptance testing (UAT)**, issue triage, and post-release checks.",
    )
    role(
        "Taro Food Delivery", "Co-founder, CEO & Product Lead", "Jan 2021–Jan 2023",
        "Led **customer interviews and competitive analysis** to set pricing assumptions and scope a minimum viable product (MVP) for informal food vendors in Phnom Penh.",
        "Led product and technical work, prototyped buyer and vendor flows in Figma, and pitched the concept and forecasts. Reached the **2021 Draper semifinal**.",
        evidence=(
            "2021 Grinspoon Concept Award · Smith College coverage",
            "https://www.smith.edu/news-events/news/capturing-smiths-entrepreneurial-spirit",
        ),
    )
    role(
        "Northeastern University", "Consultant (Technical Product Development)", "Jun 2022–Jan 2023",
        "Helped design Ada’s SaaS architecture with PhD researchers and UX designers. Integrated front-end and back-end components with pre-trained models in a **working alpha**.",
        "Tested and refined the alpha in design sprints using client and stakeholder feedback. Ada later became Tadavo, a Boston startup.",
    )
    role(
        "Toyota Research Institute–sponsored project", "Student Researcher", "Sep 2021–May 2022",
        "Tested an automated story-generation system, improved a discriminator network, and documented Common Lisp debugging workflows for research collaborators.",
    )
    role(
        "Vertex Pharmaceuticals", "Process Excellence Intern", "Jun–Aug 2021",
        "Designed operator workflows with embedded procedures and helped integrate Tulip and OSI PI via REST APIs, supporting automation for about **2,500 manufacturing components**.",
    )


    section("SELECTED RESEARCH")
    add(
        '<b><a href="https://tevy-b.github.io/insights/mobile-brokerage-reviews/" color="#174b39"><u>Mobile Brokerage Research</u></a></b>'
        ' | Analyzed customer reviews to identify recurring trading friction and propose product changes to test.',
        "detail",
    )
    add(
        '<b><a href="https://tevy-b.github.io/insights/ai-infrastructure-bottleneck/" color="#174b39"><u>AI Infrastructure Strategy</u></a></b>'
        ' | Semiconductor research on how high-bandwidth memory (HBM) shapes accelerator strategy and platform economics.',
        "detail",
    )
    add(
        "<b>NIST Surface Measurement</b> | Built MATLAB tools and applied Monte Carlo methods to assess "
        "measurement error across roughly 17 million data points.",
        "detail",
    )

    add("<b>Complaint Analytics</b> | Built a Tableau dashboard tracking service KPIs across 75,513 complaints.", "detail")

    section("EDUCATION, LEADERSHIP &amp; SKILLS")
    add(
        "<b>Smith College</b> | B.A., Computer Science, minor in Statistical &amp; Data Sciences | 2022",
        "detail",
    )
    add("<b>Leadership</b> | President, Society of Women Engineers chapter, Smith College", "detail")
    add("Vice President, Phi Theta Kappa Honor Society, Montgomery College", "detail")
    add(
        "<b>Product skills</b> | Discovery, roadmap planning, backlog prioritization, prototyping, KPI analysis",
        "detail",
    )
    add("<b>Tools</b> | SQL, Python, Power BI, Tableau, Figma, Jira, Confluence, ServiceNow, REST APIs", "detail")

    SimpleDocTemplate(
        str(output), pagesize=letter, leftMargin=48, rightMargin=48, topMargin=32,
        bottomMargin=32, title="Tevy Bong | Product Management Resume", author="Tevy Bong",
    ).build(story)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--font-dir", type=Path, default=Path("/usr/share/fonts/truetype/open-sans"))
    args = parser.parse_args()
    build(args.output, args.font_dir)
