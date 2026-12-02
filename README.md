# SYNCLINK

The event website and its content editor are built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The public website is at `/` and the editor is at `/admin.html`.

On the editor's first visit, create a local username and password. The editor stores a salted password hash in this browser and requires sign-in again after a reload; you can change the password from the editor overview. If you clear this site's local storage, the account and saved content are removed and setup starts over.

## Build

```sh
npm run build
npm run preview
```

The editor saves content in the current browser's local storage. This is a front-end demo, not a shared publishing service: changes are not sent to a server and are not visible to other browsers or devices.

The editor login is also browser-only, not server-side access control. Anyone with access to this device or browser storage can access the saved content, so do not use it to protect sensitive information.
