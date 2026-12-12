package helpers

import (
	"unicode"
	"unicode/utf8"
)

func FirtsLetterUpper(s string) string {
	if len(s) == 0 || s == "" {
		return ""
	}

	letter, size := utf8.DecodeRuneInString(s)
	word := string(unicode.ToUpper(letter)) + s[size:]
	return word
}