# Instinct_POC_1

Proof-of-concept repo for Instinct onboarding workflows.

## OCR Output

Extracted from the mock visa card scan (`visa.png`, source image in Google Drive: `visa.png`, file ID `1gmfmQ6Qt63PPAN6hpZ3y8CcrbcoYRkxw`). All data below is synthetic mock data, not a real document.

```
=== FRONT ===
4921 8234 5678 1234
VISA
VALID FROM 01/24
EXPIRES END 01/29
JOHN SMITH
Bank of Ireland

=== BACK ===
This card is issued by and remains the property of
CVC 888
1302456789222
This card is issued by Bank of Ireland and remains its property. Subject to Bank of Ireland terms and conditions. In case of loss, please contact Bank of Ireland immediately at +353 1 234 5678 (or 1850 365 365) and visit bankofireland.com.
```

The same text is committed as `ocr-reference.txt` and acts as the verified reference for regression checks.

## Verify the OCR reference

```bash
npm run verify:ocr-reference
```

This compares the OCR Output section above against `ocr-reference.txt` and fails if they differ.

## Refresh the OCR data

If the source image in Google Drive is updated:

1. Download the new `visa.png` from Drive and replace `visa.png`.
2. Re-run OCR on the image.
3. Update the OCR Output section in this README and `ocr-reference.txt` with the new text.
4. Run `npm run verify:ocr-reference` to confirm both copies match.
