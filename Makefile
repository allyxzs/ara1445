.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1445 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1445 demo
grafico:
	./bin/ara1445 grafico > assets/grafico.svg
serve:
	./bin/ara1445 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1445 grafico > /tmp/ara1445-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1445-grafico-check.svg
	./bin/ara1445 demo > /dev/null
	./bin/ara1445 hz exemplo/estrela.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
