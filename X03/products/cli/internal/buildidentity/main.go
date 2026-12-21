// buildidentity records the exact self-contained CLI source tree used to build
// an artifact, including exports that have no Git metadata. It reads no runtime
// state or credentials and excludes output/dependency directories.
package main

import (
	"crypto/sha256"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
)

func main() {
	hash := sha256.New()
	err := filepath.WalkDir(".", func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if entry.IsDir() {
			if entry.Name() == "dist" || entry.Name() == ".git" || entry.Name() == "vendor" || entry.Name() == "__pycache__" {
				return filepath.SkipDir
			}
			return nil
		}
		switch filepath.Ext(path) {
		case ".go", ".mod", ".sum", ".py", ".sh", ".ps1":
		default:
			return nil
		}
		data, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		fmt.Fprintf(hash, "%s\x00", filepath.ToSlash(path))
		hash.Write(data)
		hash.Write([]byte{0})
		return nil
	})
	if err != nil {
		fmt.Fprintln(os.Stderr, "Cannot fingerprint CLI source:", err)
		os.Exit(1)
	}
	fmt.Printf("%x\n", hash.Sum(nil))
}
