# Homecore Tenant Care

**بوابة هوم كور لخدمات المستأجرين**

A front door for the repairs, inspections, and spare parts that keep a home running. The GitHub Pages site pairs a 3D house illustration with a simple tenant request form, light and dark themes, and English and Saudi Arabic interfaces. The Arabic layout reads right to left.

<img src="assets/homecore-house.webp" alt="Homecore’s cobalt-roof house illustration with a wrench" width="360">

[Open Homecore Tenant Care](https://oia7.github.io/homecore-tenant-care/)

## Try the request flow

Choose **Maintenance**, **Inspection**, or **Product request**. Enter your details and choose **Preview request**. Select **Edit request** to make changes or **Open WhatsApp** to review the prefilled message in the store’s chat. Tap **Send** in WhatsApp when you’re ready.

The site previews optional photos locally. Attach the photo in WhatsApp before sending. Closing the request form clears its draft, and the separate **WhatsApp** button opens the store chat with a general greeting.

## Run locally

From the repository root, run the following command with Python 3.

```sh
python3 -m http.server 8000
```

The static site uses `index.html`, `styles.css`, JavaScript files, and the `assets/` directory. Open the page after the server starts. [Local preview](http://localhost:8000)

## Future delivery option

Automatic WhatsApp delivery requires a server, a registered Meta WhatsApp Business Platform sender, and approved message templates. Keep the API token and other credentials in server-side secrets. [Meta WhatsApp Business Platform setup](https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started)

## Publish with GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. GitHub shows the public URL once deployment succeeds. The site uses relative asset paths, so it works under the repository’s Pages URL.

The 3D artwork lives in `assets/homecore-house.webp`. The assets folder also includes the font license notices.
