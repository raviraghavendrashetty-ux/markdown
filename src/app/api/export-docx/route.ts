import { NextResponse } from 'next/server';
import htmlToDocx from 'html-to-docx';

export async function POST(request: Request) {
  try {
    const { htmlContent } = await request.json();

    if (!htmlContent) {
      return new NextResponse('Bad Request: htmlContent is missing', { status: 400 });
    }

    const fileBuffer = await htmlToDocx(htmlContent);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': 'attachment; filename="markflow.docx"',
      },
    });
  } catch (error: any) {
    console.error('Error generating DOCX:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
