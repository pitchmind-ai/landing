CHECK_IMAGE := pitchmind-landing-check:dev
CHECK_PORT ?= 4191

.PHONY: verify preview-check

verify:
	docker build --file Dockerfile.check --tag $(CHECK_IMAGE) .

preview-check:
	docker run --rm --name pitchmind-landing-check --publish 127.0.0.1:$(CHECK_PORT):4173 $(CHECK_IMAGE)
