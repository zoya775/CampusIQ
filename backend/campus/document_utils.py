
from pypdf import PdfReader
from docx import Document
from pptx import Presentation


def extract_document_text(
    file_field,
    max_pages=50,
    max_slides=100,
    max_chars=40000,
):
    """
    Extract text from PDF, DOCX, and PPTX files.
    Limits extraction to avoid storing excessively large amounts of text.
    """

    if not file_field:
        return ""

    filename = getattr(file_field, "name", "") or ""
    extension = filename.lower().rsplit(".", 1)[-1]

    if extension not in ["pdf", "docx", "pptx"]:
        return ""

    extracted_text = []
    total_chars = 0

    def add_text(text):
        nonlocal total_chars

        text = (text or "").strip()

        if not text:
            return False

        remaining_chars = max_chars - total_chars

        if remaining_chars <= 0:
            return False

        text = text[:remaining_chars]
        extracted_text.append(text)
        total_chars += len(text)

        return total_chars < max_chars

    file_field.open("rb")

    try:
        if extension == "pdf":
            reader = PdfReader(file_field)

            if reader.is_encrypted:
                raise ValueError("Encrypted PDFs are not supported.")

            for page in reader.pages[:max_pages]:
                if not add_text(page.extract_text() or ""):
                    break

        elif extension == "docx":
            document = Document(file_field)

            # Extract paragraphs.
            for paragraph in document.paragraphs:
                if not add_text(paragraph.text):
                    break

            # Extract tables.
            if total_chars < max_chars:
                for table in document.tables:
                    for row in table.rows:
                        row_text = " | ".join(
                            cell.text.strip() for cell in row.cells
                            if cell.text.strip()
                        )

                        if not add_text(row_text):
                            break

                    if total_chars >= max_chars:
                        break

        elif extension == "pptx":
            presentation = Presentation(file_field)

            for slide_index, slide in enumerate(presentation.slides):
                if slide_index >= max_slides:
                    break
                # Extract text from each slide's shapes.
                for shape in slide.shapes:
                    if shape.has_text_frame:
                        if not add_text(shape.text):
                            break

                    # Extract table content.
                    if shape.has_table and total_chars < max_chars:
                        for row in shape.table.rows:
                            row_text = " | ".join(
                                cell.text.strip() for cell in row.cells
                                if cell.text.strip()
                            )

                            if not add_text(row_text):
                                break

                    if total_chars >= max_chars:
                        break

                if total_chars >= max_chars:
                    break

        return "\n\n".join(extracted_text)

    finally:
        file_field.close()


# Keep the old function name for compatibility with any existing code.
def extract_pdf_text(file_field, max_pages=50, max_chars=40000):
    return extract_document_text(
        file_field,
        max_pages=max_pages,
        max_chars=max_chars,
    )
