import PyPDF2

with open("d:/Game_Portfolio/Patnaik_Sumit_Siebel_Developer.pdf", "rb") as f:
    reader = PyPDF2.PdfReader(f)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"

with open("d:/Game_Portfolio/output.txt", "w", encoding="utf-8") as out:
    out.write(text)
