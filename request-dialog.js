(() => {
  const dialog = document.querySelector("#request-dialog");
  if (!dialog) return;

  const byId = (id) => document.getElementById(id);
  const panel = dialog.querySelector(".request-panel");
  const close = dialog.querySelector("[data-close-request]");
  const form = byId("request-form");
  const review = byId("request-review");
  const title = byId("request-title");
  const intro = byId("request-intro");
  const type = byId("request-type");
  const phone = byId("tenant-phone");
  const description = byId("request-description");
  const descriptionLabel = byId("request-description-label");
  const reviewType = byId("request-review-type");
  const photoInput = byId("request-photo");
  const photoPreview = byId("request-photo-preview");
  const photoImage = byId("request-photo-image");
  const photoName = byId("request-photo-name");
  const photoFeedback = byId("request-photo-feedback");
  const reviewPhoto = byId("request-review-photo");
  const reviewPhotoImage = byId("request-review-photo-image");
  const reviewPhotoName = byId("request-review-photo-name");
  const submitResult = byId("request-result");
  const submitFeedback = byId("request-submit-feedback");
  const edit = byId("request-edit");
  const whatsapp = byId("request-whatsapp");
  const whatsappPhotoHint = byId("request-whatsapp-photo-hint");
  const fields = [
    { input: byId("tenant-name"), preview: byId("request-review-name"), label: "request.name", validation: "request.name.required" },
    { input: phone, preview: byId("request-review-phone"), label: "request.phone", validation: "request.phone.invalid" },
    { input: byId("tenant-building"), preview: byId("request-review-building"), label: "request.building", validation: "request.building.required" },
    { input: byId("tenant-locality"), preview: byId("request-review-locality"), label: "request.locality", validation: "request.locality.required" },
    { input: byId("tenant-unit"), preview: byId("request-review-unit"), label: "request.unit", validation: "request.unit.required" },
    { input: description, preview: byId("request-review-description"), label: "request.details", validation: "request.details.required" },
  ];

  const storeChat = "https://wa.me/966535076258";
  const requestTypes = new Set(["maintenance", "inspection", "product"]);
  const supportedPhotos = new Set(["image/jpeg", "image/png", "image/webp"]);
  const maxPhotoSize = 10_000_000;
  let stage = "form";
  let openingTrigger;
  let startedOnBackdrop = false;
  let selectedPhoto = null;
  let photoUrl = "";
  let photoStatus = "";
  let result = {};

  function language() {
    return (window.homecore?.language ?? document.documentElement.lang) === "ar" ? "ar" : "en";
  }

  function t(key) {
    return window.homecore?.t(key) ?? window.homecoreRequestMessages[language()][key];
  }

  function render() {
    form.hidden = stage !== "form";
    review.hidden = stage !== "review";

    if (stage === "form") {
      const key = `request.${type.value}`;
      title.textContent = t(`${key}.title`);
      intro.textContent = t(`${key}.intro`);
      descriptionLabel.textContent = t(`${key}.label`);
      description.placeholder = t(`${key}.example`);
      photoFeedback.hidden = !photoStatus;
      photoFeedback.textContent = photoStatus ? t(photoStatus) : "";
      fields.forEach(({ input, validation }) => {
        if (input.validity.customError) input.setCustomValidity(t(validation));
      });
    }

    if (stage === "review") {
      title.textContent = t("request.review.title");
      reviewType.textContent = t(`request.${type.value}.type`);
      const message = [
        t("request.whatsapp.greeting"),
        "",
        `${t("request.type")}: ${reviewType.textContent}`,
        ...fields.map(({ label, preview }) => `${t(label)}: ${preview.textContent}`),
      ].join("\n");
      const destination = new URL(storeChat);
      destination.searchParams.set("text", message);
      whatsapp.href = destination.href;
      whatsappPhotoHint.hidden = !selectedPhoto;
      submitResult.hidden = !result.key;
      submitFeedback.textContent = result.key ? t(result.key) : "";
    }
  }

  function showStage(next) {
    stage = next;
    render();
    panel.scrollTop = 0;
    if (dialog.open) title.focus({ preventScroll: true });
  }

  function clearPhoto() {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    selectedPhoto = null;
    photoUrl = "";
    photoStatus = "";
    photoPreview.hidden = true;
    reviewPhoto.hidden = true;
    photoImage.removeAttribute("src");
    reviewPhotoImage.removeAttribute("src");
    photoName.textContent = "";
    reviewPhotoName.textContent = "";
  }

  function resetDraft() {
    form.reset();
    fields.forEach(({ input }) => input.setCustomValidity(""));
    clearPhoto();
    fields.forEach(({ preview }) => { preview.textContent = ""; });
    result = {};
    whatsapp.href = storeChat;
    whatsappPhotoHint.hidden = true;
    showStage("form");
  }

  function openRequest(trigger) {
    const category = trigger.dataset.request;
    if (!requestTypes.has(category)) return;
    type.value = category;
    openingTrigger = trigger;
    if (!dialog.open) dialog.showModal();
    showStage("form");
  }

  document.querySelectorAll("[data-request]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openRequest(trigger);
    });
  });

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    resetDraft();
    openingTrigger?.focus({ preventScroll: true });
  });
  dialog.addEventListener("pointerdown", (event) => {
    startedOnBackdrop = event.target === dialog;
  });
  dialog.addEventListener("click", (event) => {
    if (startedOnBackdrop && event.target === dialog) dialog.close();
    startedOnBackdrop = false;
  });

  document.addEventListener("homecore:language", render);
  type.addEventListener("change", render);
  fields.forEach(({ input }) => {
    input.addEventListener("input", () => input.setCustomValidity(""));
  });

  function validPhone(value) {
    const digits = value
      .replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) - (digit <= "٩" ? 0x0660 : 0x06f0)))
      .replace(/[()\s.-]/g, "");

    if (/^(?:\+|00)?966/.test(digits)) return /^(?:\+|00)?9665\d{8}$/.test(digits);
    return /^05\d{8}$/.test(digits) || /^\+[1-9]\d{7,14}$/.test(digits);
  }

  photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    clearPhoto();

    if (file && supportedPhotos.has(file.type) && file.size > 0 && file.size <= maxPhotoSize) {
      selectedPhoto = file;
      photoUrl = URL.createObjectURL(file);
      photoImage.hidden = false;
      reviewPhotoImage.hidden = false;
      photoImage.src = photoUrl;
      photoName.textContent = file.name;
      photoPreview.hidden = false;
    } else if (file) {
      photoInput.value = "";
      photoStatus = "request.photo.format";
    }
    render();
  });

  photoImage.addEventListener("error", () => {
    if (!selectedPhoto) return;
    photoImage.hidden = true;
    reviewPhotoImage.hidden = true;
    photoStatus = "request.photo.previewError";
    if (stage === "review") result = { key: photoStatus };
    render();
  });

  byId("request-photo-remove").addEventListener("click", () => {
    clearPhoto();
    photoInput.value = "";
    photoStatus = "request.photo.removed";
    render();
    photoInput.focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    fields.forEach(({ input, validation }) => {
      const value = input.value.trim();
      const valid = input === phone ? validPhone(value) : Boolean(value);
      input.setCustomValidity(valid ? "" : t(validation));
    });
    if (!form.reportValidity()) return;

    fields.forEach(({ input, preview }) => {
      const value = input.value.trim();
      preview.textContent = value;
    });

    reviewPhoto.hidden = !selectedPhoto;
    if (selectedPhoto) {
      reviewPhotoImage.src = photoUrl;
      reviewPhotoName.textContent = selectedPhoto.name;
    }
    result = photoStatus === "request.photo.previewError" ? { key: photoStatus } : {};
    showStage("review");
  });

  edit.addEventListener("click", () => {
    result = {};
    showStage("form");
  });

  render();
})();
