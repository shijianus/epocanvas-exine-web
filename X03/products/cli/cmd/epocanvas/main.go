package main

import (
	"bufio"
	"context"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"os/signal"
	"strings"
	"time"

	"epocanvas/products/cli/internal/product"
	"epocanvas/products/cli/internal/terminal"
	"golang.org/x/term"
)

func exitCode(err error) int {
	if err == nil {
		return 0
	}
	var p *product.Error
	if errors.As(err, &p) {
		return p.Exit
	}
	if errors.Is(err, context.Canceled) {
		return 130
	}
	return 4
}
func report(err error, jsonOutput bool) int {
	if err == nil {
		return 0
	}
	var p *product.Error
	if !errors.As(err, &p) {
		p = &product.Error{Code: "CLI_ERROR", Message: "The operation could not complete; no success was asserted.", Exit: exitCode(err)}
	}
	if jsonOutput {
		fmt.Fprintf(os.Stderr, "{\"error\":{\"code\":%q,\"message\":%q},\"qualification\":%q}\n", product.CleanTerminal(p.Code), product.CleanTerminal(p.Message), product.Qualification)
	} else {
		fmt.Fprintln(os.Stderr, product.CleanTerminal(p.Error()))
	}
	return p.Exit
}
func execute(app *product.App, args []string) error {
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)
	defer stop()
	return app.Execute(ctx, args)
}
func main() { os.Exit(run()) }
func run() int {
	flags := flag.NewFlagSet("epocanvas", flag.ContinueOnError)
	// Never let flag parsing echo untrusted option names or values.
	flags.SetOutput(io.Discard)
	endpoint := flags.String("endpoint", "http://127.0.0.1:47831", "isolated loopback TEST application service")
	fixture := flags.String("fixture", "community", "community, standard or empty isolated data environment")
	profile := flags.String("profile", "synthetic", "synthetic only; production qualification is blocked")
	jsonOutput := flags.Bool("json", false, "metadata-only structured output")
	batch := flags.Bool("batch", false, "read product commands from stdin; metadata-only")
	timeout := flags.Duration("timeout", 15*time.Second, "bounded ordinary request timeout (1s..60s)")
	help := flags.Bool("help", false, "show command reference")
	version := flags.Bool("version", false, "show build provenance")
	flags.Usage = func() {
		fmt.Fprintln(os.Stderr, product.HelpText)
		flags.SetOutput(os.Stderr)
		flags.PrintDefaults()
		flags.SetOutput(io.Discard)
	}
	if e := flags.Parse(os.Args[1:]); e != nil {
		if errors.Is(e, flag.ErrHelp) {
			return 0
		}
		return report(product.Fail("INVALID_OPTION", "Invalid option or value. Use --help for supported flags.", 2), *jsonOutput)
	}
	if *profile != "synthetic" {
		return report(product.Fail("PRODUCTION_INTEGRATION_BLOCKED", "r29 production requires a qualified launcher/private socketpair and real Core/Owner. This TEST build never falls back from production to HTTP or synthetic data.", 3), *jsonOutput)
	}
	if *timeout < time.Second || *timeout > 60*time.Second {
		return report(product.Fail("TIMEOUT_INVALID", "Timeout must be between 1s and 60s.", 2), *jsonOutput)
	}
	client, e := product.NewClient(*endpoint, *fixture, *timeout)
	if e != nil {
		return report(e, *jsonOutput)
	}
	defer func() {
		ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
		defer cancel()
		_ = client.Close(ctx)
	}()
	interactive := term.IsTerminal(int(os.Stdin.Fd())) && term.IsTerminal(int(os.Stdout.Fd())) && !*batch
	ssh := os.Getenv("SSH_CONNECTION") != "" || os.Getenv("SSH_CLIENT") != "" || os.Getenv("SSH_TTY") != ""
	app := &product.App{Client: client, Out: os.Stdout, JSON: *jsonOutput, Interactive: interactive, SSH: ssh}
	args := flags.Args()
	if *help {
		args = []string{"help"}
	}
	if *version {
		args = []string{"version"}
	}
	if len(args) > 0 {
		if interactive && !ssh && !*jsonOutput && args[len(args)-1] != "--json" && (args[0] == "attachment" || args[0] == "draft" || args[0] == "search") {
			fmt.Fprintln(os.Stderr, product.CaptureLimit)
		}
		return report(execute(app, args), *jsonOutput || args[len(args)-1] == "--json")
	}
	fmt.Fprintln(os.Stderr, "EpoCanvas CLI · DEMO / TEST ONLY · SYNTHETIC-BACKEND-ONLY")
	fmt.Fprintln(os.Stderr, "Real native process; production Core/Owner and secret prompts are BLOCKED. Type help.")
	if interactive && !*jsonOutput {
		fmt.Fprintln(os.Stderr, product.CaptureLimit)
	}
	if ssh {
		fmt.Fprintln(os.Stderr, "SSH session detected: metadata-only. Missing SSH environment alone never proves native qualification.")
	}
	if !interactive {
		scanner := bufio.NewScanner(os.Stdin)
		scanner.Buffer(make([]byte, 4096), 65536)
		code := 0
		for scanner.Scan() {
			line := strings.TrimSpace(scanner.Text())
			if line == "" {
				continue
			}
			if line == "exit" || line == "quit" {
				break
			}
			tokens, err := product.SplitCommand(line)
			if err == nil {
				err = execute(app, tokens)
			}
			if err != nil {
				code = report(err, *jsonOutput)
			}
		}
		if scanner.Err() != nil {
			return report(product.Fail("INPUT_LIMIT", "Batch input exceeded the bounded line size or was interrupted.", 2), *jsonOutput)
		}
		return code
	}
	editor := terminal.New(os.Stdin, os.Stdout)
	for {
		line, err := editor.ReadLine("epocanvas › ")
		if errors.Is(err, io.EOF) {
			return 0
		}
		if errors.Is(err, terminal.ErrInterrupt) {
			continue
		}
		if err != nil {
			return report(err, *jsonOutput)
		}
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		if line == "exit" || line == "quit" {
			return 0
		}
		if line == "clear" {
			fmt.Fprint(os.Stdout, "\x1b[2J\x1b[H")
			fmt.Fprintln(os.Stderr, product.CaptureLimit)
			continue
		}
		if line == "history" {
			for i, h := range editor.History {
				fmt.Fprintf(os.Stdout, "%d  %s\n", i+1, product.CleanTerminal(h))
			}
			continue
		}
		tokens, err := product.SplitCommand(line)
		if err != nil {
			report(err, *jsonOutput)
			continue
		}
		editor.Remember(line)
		if err = execute(app, tokens); err != nil {
			report(err, *jsonOutput)
		}
	}
}
