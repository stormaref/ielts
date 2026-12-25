# IELTS practice

[Open the Academic IELTS practice site](https://stormaref.github.io/ielts/).

Cambridge IELTS Academic books 18–21 include 16 computer practice tests across all four skills. Each test also links to its extracted text, answer keys, transcripts and figures. Mark a Reading passage or Listening part to see a score, or save a Writing or Speaking response for review. Use **Download test results** to take your answers and scores with you. In Speaking, **Download all speaking answers (.zip)** includes the notes and every recorded take from the selected test, grouped by part. Each take also has an individual download button.

[Topic collocations](https://stormaref.github.io/ielts/index.html?view=collocations) groups phrases from Alireza Memarzadeh’s *IELTS Maximiser Speaking* into ten topics with four sets per topic. Each set includes three phrases, original gap-fill examples and a speaking prompt. The references use the PDF viewer’s page numbers. **Practise these three** saves your self-ratings in this browser, and **Review missed** mixes up to three missed phrases across topics.

The Pages tracker is read-only. Online attempts stay in the browser. To manage scores for Cambridge 18–21, open the local project’s `index.html` and select **Import results**. The local study library lives in `Cambridge Practice Tests/`, with a `Source text/` folder in each test directory.

The dashboard, results, materials and test sections share one entry point. Query-string routes work on GitHub Pages, and the local app also supports fragment navigation. The app loads question content from `practice/tests/` when a test opens. It runs from `index.html` without a build step.

Reviewed Writing submissions are archived in `tracker/writing-submissions.js`. Add a dated entry with a unique ID for each reviewed draft, its original text, four criterion marks, their rationales and comments anchored to exact excerpts. Add expressions from the essay to the appropriate task group in `tracker/vocabulary.js`, with an exact source phrase where applicable, a definition and a gap-fill example. Review links and scores are derived from these records. Publishing an entry makes its contents public.

Each reviewed Writing task has its own page under `reviews/`. The submission ID in the link selects the reviewed draft.

For this tracker’s Speaking practice reviews, use 80% of the nine pronunciation points (7.2). Record the estimated mean of fluency and coherence, lexical resource, and grammatical range and accuracy in `speakingReviews` in `tracker/progress.js`. The tracker gives each of the four criteria equal weight and rounds the final practice band to the nearest half.

Open a Speaking part and choose **Start conversation** to hear its examiner prompts and record a separate reply to each one. Selecting a different Speaking part plays its examiner prompt. Use **Stop recording** when you finish an answer. The examiner resumes at your next question when you return. Part 2 gives you one minute to prepare and up to two minutes to speak. Replies are saved in this browser and restored when you reopen the same test and part. Download a reply to keep a separate copy or move it to another device. The examiner clips were generated with the British English Emma voice from [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M).
