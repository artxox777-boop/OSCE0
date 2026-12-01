# Peds OSCE Sim

A free Android app for practising pediatric OSCE stations, with explained answers.

- **Clinical stations:** take a history, examine, order tests, then answer the examiner's questions.
- **Counselling stations:** choose what to say at each step of the conversation (breaking bad news, immunisation, chronic illness).
- **Debrief:** your score, what you missed, why each answer is right, and key learning points.
- Works offline. No ads, no account.

GitHub builds the APK for you. You don't need Android Studio.

---

## Get the APK (one-time setup, about 10 minutes)

Use a **computer** for the upload. A phone browser can't upload folders properly.

### 1. Create the repository
1. Sign in at github.com.
2. Click **+** (top right), then **New repository**.
3. Name it `peds-osce`. Choose **Public** (GitHub Actions minutes are free and unlimited for public repositories).
4. Tick **Add a README file**, then click **Create repository**.

### 2. Upload the files
1. Unzip `peds-osce.zip` on your computer.
2. In your repository, click **Add file**, then **Upload files**.
3. Open the unzipped `peds-osce` folder. Select **everything inside it** (`www`, `icon`, `signing`, `tools`, `package.json`, `capacitor.config.json`, the guides) and drag it onto the page.
4. Click **Commit changes**.

### 3. Add the build file
The `.github` folder is hidden on most computers, so it's easiest to create it by hand:
1. Click **Add file**, then **Create new file**.
2. In the name box, type exactly: `.github/workflows/build-apk.yml`
3. Open `build-apk.yml` from the unzipped folder (it's in `.github/workflows/`, and there's also a visible copy called `build-apk.yml.txt`). Copy all of it and paste it into the big box.
4. Click **Commit changes**.

### 4. Wait for the build
1. Click the **Actions** tab. You'll see **Build APK** running (yellow dot).
2. After about 5–8 minutes it turns into a green tick.
   - If it shows a red cross, click it to see which step failed.

### 5. Install on your phone
1. On your phone, open your repository on github.com.
2. Go to **Releases** (on the right side, or at the bottom on mobile).
3. Tap the newest release, then tap **PedsOSCE.apk** to download it.
4. Open the file. Android will ask to allow installing from your browser; allow it, then tap **Install**.

Every time you change a file on GitHub, a new APK is built automatically. New versions install over the old one and keep your scores.

---

## Add your own cases

1. In your repository, open `www/cases/` and look at `_template.js`.
2. Click **Add file**, then **Create new file**. Name it, for example, `www/cases/my-case.js`. Paste the template and fill it in.
3. Open `www/cases/_list.js`, click the pencil icon, and add `"my-case.js",` to the list.
4. Commit. The new APK appears in Releases a few minutes later.

The full description of every field is in **CASE_GUIDE.md**. The build checks your case files first. If you made a mistake (a missing comma, a wrong answer number), the **Check case files** step fails and tells you which file and line to fix.

## Try it on a computer
Open `www/index.html` in Chrome to test cases before uploading.

## Included cases
| System | Case | Station |
|---|---|---|
| Respiratory | Acute severe asthma | History & Examination |
| Cardiology | Large VSD with heart failure | Examination & Discussion |
| Gastroenterology | Gastroenteritis with dehydration | History & Examination |
| Neurology | Simple febrile seizure | History & Discussion |
| Nephrology | Nephrotic syndrome | History & Examination |
| Haematology | Sickle cell painful crisis | History & Discussion |
| Endocrinology | DKA, new type 1 diabetes | History, Examination & Discussion |
| Nutrition | Severe acute malnutrition (kwashiorkor) | History, Examination & Discussion |
| Neonatology | Neonatal jaundice | History & Discussion |
| Counselling | Breaking bad news: Down syndrome | SPIKES |
| Counselling | Hesitant parent: measles vaccine | Immunisation |
| Counselling | New diagnosis of epilepsy | Chronic illness |

**For study only.** The cases follow common guidelines (WHO, NICE, standard pediatric textbooks). Check doses and protocols with your lecturers and local guidelines.

## Notes
- The artwork is original, drawn in code (`www/js/art.js`). It's inspired by clinical simulation apps but copies no one's characters.
- The `signing` folder holds the key that signs the APK, so updates install over old versions. It's fine for a free study app shared directly. If you ever publish on the Play Store, make a new private key.
