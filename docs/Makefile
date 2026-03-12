TEX = xelatex
FLAGS = -interaction=nonstopmode
SRC = brief-carte-de-visite.tex
PDF = $(SRC:.tex=.pdf)

.PHONY: all clean

all: $(PDF)

$(PDF): $(SRC) logo.png logo-white.png
	$(TEX) $(FLAGS) $(SRC)

clean:
	rm -f *.aux *.log *.out *.pdf
