.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1637 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1637 demo
grafico:
	./bin/ara1637 grafico assets/grafico.svg
serve:
	./bin/ara1637 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1637 grafico /tmp/ara1637-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1637-grafico-check.svg
	./bin/ara1637 demo > /dev/null
	./bin/ara1637 explore exemplo/entrada.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
