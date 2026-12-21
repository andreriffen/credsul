import {
  PDFDocument,
  StandardFonts,
  rgb,
} from 'pdf-lib'
import { companyProfile } from '../../src/domain/company'
import type { ContractPageRole } from '../../src/features/contracts/composition/contract-definition'

const institutionalGreen = rgb(0, 0.345, 0.247)
const textColor = rgb(0.13, 0.13, 0.13)
const mutedColor = rgb(0.38, 0.38, 0.38)

export async function applyDocumentChrome(
  document: PDFDocument,
  generatedAt: string,
  logoPng: Uint8Array,
  pageRoles: readonly ContractPageRole[],
) {
  const regularFont = await document.embedFont(StandardFonts.Helvetica)
  const boldFont = await document.embedFont(StandardFonts.HelveticaBold)
  const logoImage = await document.embedPng(logoPng)
  const logoAspectRatio = logoImage.width / logoImage.height
  const pages = document.getPages()
  const totalPages = pages.length

  if (pageRoles.length !== totalPages) {
    throw new Error(
      `PDF page count (${totalPages}) does not match the contract definition (${pageRoles.length}).`,
    )
  }

  pages.forEach((page, index) => {
    const role = pageRoles[index]
    const { width, height } = page.getSize()

    if (role !== 'cover') {
      const headerLogoWidth = 118
      page.drawImage(logoImage, {
        x: 40,
        y: height - 61,
        width: headerLogoWidth,
        height: headerLogoWidth / logoAspectRatio,
      })

      const companyNameWidth = boldFont.widthOfTextAtSize(
        companyProfile.legalName,
        7,
      )
      const cnpjText = `CNPJ: ${companyProfile.cnpj}`
      const cnpjWidth = regularFont.widthOfTextAtSize(cnpjText, 6.5)
      page.drawText(companyProfile.legalName, {
        x: width - 40 - companyNameWidth,
        y: height - 44,
        size: 7,
        font: boldFont,
        color: textColor,
      })
      page.drawText(cnpjText, {
        x: width - 40 - cnpjWidth,
        y: height - 56,
        size: 6.5,
        font: regularFont,
        color: textColor,
      })
      page.drawLine({
        start: { x: 40, y: height - 78 },
        end: { x: width - 40, y: height - 78 },
        thickness: 1,
        color: institutionalGreen,
      })
    }

    page.drawLine({
      start: { x: 40, y: 48 },
      end: { x: width - 40, y: 48 },
      thickness: 0.8,
      color: institutionalGreen,
    })
    if (role === 'cover') {
      return
    }

    const companyFooterDetails =
      ` | CNPJ: ${companyProfile.cnpj} | ${companyProfile.institutionalEmail}`
    const companyFooterNameWidth = boldFont.widthOfTextAtSize(
      companyProfile.legalName,
      5.5,
    )
    page.drawText(companyProfile.legalName, {
      x: 40,
      y: 35,
      size: 5.5,
      font: boldFont,
      color: mutedColor,
    })
    page.drawText(companyFooterDetails, {
      x: 40 + companyFooterNameWidth,
      y: 35,
      size: 5.5,
      font: regularFont,
      color: mutedColor,
    })

    const footerLogoWidth = 58
    page.drawImage(logoImage, {
      x: width - 193,
      y: 25,
      width: footerLogoWidth,
      height: footerLogoWidth / logoAspectRatio,
    })

    const pageLabel = `${generatedAt} — Pág. ${index + 1}/${totalPages}`
    const pageLabelWidth = regularFont.widthOfTextAtSize(pageLabel, 5.2)
    page.drawText(pageLabel, {
      x: width - 40 - pageLabelWidth,
      y: 31,
      size: 5.2,
      font: regularFont,
      color: mutedColor,
    })
  })
}
