# Calm Book for Samsung Tizen TVs

This folder makes the Calm Book reader installable on Samsung Tizen TVs (Tizen 5.0+).

## Build

```sh
./tizen/build.sh            # all stories
./tizen/build.sh --public   # without stories that use third-party character names
```

The output is `dist/CalmBook.wgt`, **unsigned**. A .wgt has to be signed with the
certificate of the TV it is installed on: use Apps2Samsung (choose "Custom WGT"),
or `tizen package -t wgt -s <profile> -- dist/CalmBook.wgt`.

## TV remote keys

| Key | Action |
| --- | --- |
| Right / Enter | next / open |
| Left | back |
| OK (single) | read the page aloud |
| OK (double) | autoplay |
| Play/Pause | autoplay |
| Yellow | read aloud |
| Red | reveal the answer |
| Green | tracking line |
| Blue | grown-up panel |
| Back | stories menu |

The navigation itself (menu, pages, questions) is the same reader used on a computer;
`tizen/tizen-keys.js` only translates the TV remote keys to the reader's keys.
