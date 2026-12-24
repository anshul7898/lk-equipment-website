/**
 * Certificates shown on the Quality page. The section is hidden while this
 * list is empty, and entries whose validity has ended are not shown.
 *
 * Add a certificate only after checking the certificate document itself
 * (standard, issuing body, certificate number and validity dates). To show the
 * document, save it under public/certificates/ and set `file`.
 *
 * Not shown, and why:
 * - ISO 9001:2008, issued by KVQA (certificate I/QSC-5619), valid 24 April 2012
 *   to 23 April 2015. It has expired, and the 2008 edition of ISO 9001 has
 *   been withdrawn.
 * - MSSIDC registration, valid 9 May 2011 to 8 May 2014. It has expired.
 * - ISO 9001:2015, ISI, CE, BIS, EN and ASTM, named in some product listings
 *   with no certificate behind them.
 */
export type Certification = {
  /** For example "ISO 9001:2015". */
  name: string;
  issuer: string;
  number: string;
  /** What the certificate covers, as written on it. */
  scope?: string;
  /** ISO dates, YYYY-MM-DD. */
  validFrom: string;
  validUntil: string;
  /** Path under public/, for example "/certificates/iso-9001-2015.pdf". */
  file?: string;
};

export const certifications: Certification[] = [];
