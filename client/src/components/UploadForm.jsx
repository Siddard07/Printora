
import "../styles/UploadForm.css";
import { useState } from "react";
import { PDFDocument } from "pdf-lib";

function UploadForm() {
  const [files, setFiles] = useState([]);

  const [preferences, setPreferences] = useState({
    printType: "black-white",
    sides: "single-sided",
    copies: 1,
  });

  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
  });

  const [currentStep, setCurrentStep] = useState("form");

  // Calculate total PDF pages
  const totalPdfPages = files.reduce((total, item) => {
    return total + (item.pageCount || 0);
  }, 0);

  // Count uploaded images
  const totalImages = files.filter((item) =>
    item.file.type.startsWith("image/")
  ).length;

  // Calculate printed PDF sides
  const totalPrintedPdfPages = totalPdfPages * preferences.copies;

  // Calculate total image prints
  const totalImagePrints = totalImages * preferences.copies;

  // Calculate total printed sides
  const totalPrintedItems =
    totalPrintedPdfPages + totalImagePrints;

  // Calculate physical PDF sheets
  
const pdfSheets = files.reduce((total, item) => {
  if (item.file.type !== "application/pdf" || !item.pageCount) {
    return total;
  }

  const sheetsPerCopy =
    preferences.sides === "double-sided"
      ? Math.ceil(item.pageCount / 2)
      : item.pageCount;

  return total + sheetsPerCopy * preferences.copies;
}, 0);


  // Handle file selection
  async function handleFileChange(event) {
    const selectedFiles = Array.from(event.target.files);

    const validFiles = selectedFiles.filter((file) => {
      return (
        file.type === "application/pdf" ||
        file.type.startsWith("image/")
      );
    });

    const newFiles = await Promise.all(
      validFiles.map(async (file) => {
        if (file.type === "application/pdf") {
          try {
            const bytes = await file.arrayBuffer();
            const pdfDoc = await PDFDocument.load(bytes);

            return {
              file,
              pageCount: pdfDoc.getPageCount(),
              error: null,
            };
          } catch {
            return {
              file,
              pageCount: null,
              error: "Unable to read PDF",
            };
          }
        }

        return {
          file,
          pageCount: null,
          error: null,
        };
      })
    );

    setFiles((previousFiles) => [
      ...previousFiles,
      ...newFiles,
    ]);

    event.target.value = "";
  }

  // Remove selected file
  function removeFile(indexToRemove) {
    setFiles((previousFiles) =>
      previousFiles.filter((_, index) => index !== indexToRemove)
    );
  }

  // Validate customer order
  function validateOrder() {
    if (files.length === 0) {
      alert("Please upload at least one file.");
      return false;
    }

    if (!customer.name.trim()) {
      alert("Please enter your name.");
      return false;
    }

    if (!/^[6-9]\d{9}$/.test(customer.mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return false;
    }

    if (files.some((item) => item.error)) {
      alert("Please remove unreadable PDF files.");
      return false;
    }

    if (
      !Number.isInteger(preferences.copies) ||
      preferences.copies < 1 ||
      preferences.copies > 100
    ) {
      alert("Copies must be between 1 and 100.");
      return false;
    }

    return true;
  }

  // Move to order review
  function handleSubmitOrder() {
    if (!validateOrder()) {
      return;
    }

    setCurrentStep("review");
  }

  // Confirm order placeholder
  function handleConfirmOrder() {
    alert(
      "Order details reviewed successfully! Actual order submission will be implemented with the backend."
    );
  }

  return (
   <section id="upload" className="upload-section">
      {currentStep === "form" ? (
        <>
          <div className="upload-heading">
            <h2>Upload Your Documents</h2>
            <p>Select PDFs or photos for printing.</p>
          </div>

          {/* File Upload */}
          <div className="upload-box">
            <input
              type="file"
              accept=".pdf,image/*"
              multiple
              onChange={handleFileChange}
            />

            <p>Choose PDF files or photos</p>
            <small>PDF, JPG, PNG and other image formats</small>
          </div>

          {/* Printing Preferences */}
          <div className="print-preferences">
            <h3>Printing Preferences</h3>

            <div className="preference-group">
              <label>Print Type</label>

              <select
                value={preferences.printType}
                onChange={(event) =>
                  setPreferences({
                    ...preferences,
                    printType: event.target.value,
                  })
                }
              >
                <option value="black-white">Black & White</option>
                <option value="colour">Colour</option>
              </select>
            </div>

            <div className="preference-group">
              <label>Print Sides</label>

              <select
                value={preferences.sides}
                onChange={(event) =>
                  setPreferences({
                    ...preferences,
                    sides: event.target.value,
                  })
                }
              >
                <option value="single-sided">Single-sided</option>
                <option value="double-sided">Double-sided</option>
              </select>
            </div>

            <div className="preference-group">
              <label>Number of Copies</label>

              <input
                type="number"
                min="1"
                max="100"
                value={preferences.copies}
                onChange={(event) =>
                  setPreferences({
                    ...preferences,
                    copies: Math.max(
                      1,
                      Math.min(100, Number(event.target.value) || 1)
                    ),
                  })
                }
              />
            </div>
          </div>

          {/* Uploaded Files */}
          <div className="file-list">
            {files.map((item, index) => (
              <div
                className="file-item"
                key={`${item.file.name}-${index}`}
              >
                <div>
                  <strong>{item.file.name}</strong>

                  <small>
                    {item.file.type === "application/pdf"
                      ? "PDF"
                      : "Image"}
                    {" · "}
                    {(item.file.size / 1024).toFixed(1)} KB
                  </small>

                  {item.pageCount !== null && (
                    <small>{item.pageCount} pages</small>
                  )}

                  {item.error && <small>{item.error}</small>}
                </div>

                <button
                  type="button"
                  onClick={() => removeFile(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Uploaded PDFs</span>
              <strong>
                {files.filter(
                  (item) => item.file.type === "application/pdf"
                ).length}
              </strong>
            </div>

            <div className="summary-row">
              <span>Total PDF pages</span>
              <strong>{totalPdfPages}</strong>
            </div>

            <div className="summary-row">
              <span>Uploaded images</span>
              <strong>{totalImages}</strong>
            </div>

            <div className="summary-row">
              <span>Copies</span>
              <strong>{preferences.copies}</strong>
            </div>

            <div className="summary-row">
              <span>Total printed sides</span>
              <strong>{totalPrintedItems}</strong>
            </div>

            <div className="summary-row">
              <span>Estimated PDF sheets</span>
              <strong>{pdfSheets}</strong>
            </div>

            <div className="summary-row">
              <span>Print type</span>
              <strong>
                {preferences.printType === "colour"
                  ? "Colour"
                  : "Black & White"}
              </strong>
            </div>

            <div className="summary-row">
              <span>Print sides</span>
              <strong>
                {preferences.sides === "single-sided"
                  ? "Single-sided"
                  : "Double-sided"}
              </strong>
            </div>
          </div>

          {/* Customer Details */}
          <div className="customer-details">
            <h3>Customer Details</h3>

            <div className="preference-group">
              <label htmlFor="customer-name">Full Name</label>

              <input
                id="customer-name"
                type="text"
                placeholder="Enter your name"
                value={customer.name}
                onChange={(event) =>
                  setCustomer({
                    ...customer,
                    name: event.target.value,
                  })
                }
              />
            </div>

            <div className="preference-group">
              <label htmlFor="customer-mobile">
                Mobile Number
              </label>

              <input
                id="customer-mobile"
                type="tel"
                placeholder="Enter your mobile number"
                maxLength={10}
                value={customer.mobile}
                onChange={(event) =>
                  setCustomer({
                    ...customer,
                    mobile: event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10),
                  })
                }
              />
            </div>
          </div>

          {/* Submit Order */}
          <div className="submit-order">
            <button
              type="button"
              onClick={handleSubmitOrder}
            >
              Review Order
            </button>
          </div>
        </>
      ) : (
        /* Order Review Screen */
        <div className="order-review">
          <div className="upload-heading">
            <h2>Review Your Order</h2>
            <p>Check your details before confirming.</p>
          </div>

          {/* Review Uploaded Files */}
          <div className="order-summary">
            <h3>Uploaded Documents</h3>

            {files.map((item, index) => (
              <div
                className="summary-row"
                key={`${item.file.name}-${index}`}
              >
                <span>
                  {item.file.name}
                  <small>
                    {item.file.type === "application/pdf"
                      ? `PDF · ${item.pageCount} pages`
                      : "Image"}
                  </small>
                </span>

                <strong>
                  {(item.file.size / 1024).toFixed(1)} KB
                </strong>
              </div>
            ))}
          </div>

          {/* Review Printing Preferences */}
          <div className="order-summary">
            <h3>Printing Preferences</h3>

            <div className="summary-row">
              <span>Print Type</span>
              <strong>
                {preferences.printType === "colour"
                  ? "Colour"
                  : "Black & White"}
              </strong>
            </div>

            <div className="summary-row">
              <span>Print Sides</span>
              <strong>
                {preferences.sides === "single-sided"
                  ? "Single-sided"
                  : "Double-sided"}
              </strong>
            </div>

            <div className="summary-row">
              <span>Copies</span>
              <strong>{preferences.copies}</strong>
            </div>

            <div className="summary-row">
              <span>Total PDF Pages</span>
              <strong>{totalPdfPages}</strong>
            </div>

            <div className="summary-row">
              <span>Total Printed Sides</span>
              <strong>{totalPrintedItems}</strong>
            </div>

            <div className="summary-row">
              <span>Estimated PDF Sheets</span>
              <strong>{pdfSheets}</strong>
            </div>
          </div>

          {/* Review Customer Details */}
          <div className="customer-details">
            <h3>Customer Details</h3>

            <div className="summary-row">
              <span>Customer Name</span>
              <strong>{customer.name}</strong>
            </div>

            <div className="summary-row">
              <span>Mobile Number</span>
              <strong>{customer.mobile}</strong>
            </div>
          </div>

          {/* Review Actions */}
          <div className="submit-order">
            <button
              type="button"
              onClick={() => setCurrentStep("form")}
            >
              Back to Edit
            </button>

            <button
              type="button"
              onClick={handleConfirmOrder}
            >
              Confirm Order
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default UploadForm;
