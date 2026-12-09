.PHONY: install

INSTALL_DIR := ../koshnarek.com/cowcat
INSTALL_REPO := ../koshnarek.com
INSTALL_PATH := cowcat
FILES := index.html cowcat-icon.svg cowcat-icon-192.png cowcat-icon-512.png manifest.webmanifest service-worker.js pwa.js style.css game.js
INSTALL_FILES := $(addprefix $(INSTALL_PATH)/,$(FILES))

install:
	mkdir -p "$(INSTALL_DIR)"
	cp $(FILES) "$(INSTALL_DIR)/"
	git -C "$(INSTALL_REPO)" add -- $(INSTALL_FILES)
	if ! git -C "$(INSTALL_REPO)" diff --cached --quiet -- $(INSTALL_FILES); then \
		git -C "$(INSTALL_REPO)" commit -m "Update Cowcat assets" \
			-- $(INSTALL_FILES); \
	fi
	git -C "$(INSTALL_REPO)" push
